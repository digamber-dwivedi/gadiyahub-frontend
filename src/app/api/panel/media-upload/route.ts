import fs from "fs";
import path from "path";
import sharp from "sharp";
import { NextRequest, NextResponse } from "next/server";

export const config = { api: { bodyParser: false } };

function safeFileName(name: string) {
  return name.replace(/[^a-z0-9.\-_]/gi, "_");
}

async function tryCompressImage(buffer: Buffer, originalName: string) {
  const baseName = path
    .basename(originalName)
    .replace(/\s+/g, "_")
    .replace(/\.[^/.]+$/, "");
  const MAX_DIM = 1600;

  try {
    const meta = await sharp(buffer).metadata();
    const width = meta.width ?? MAX_DIM;
    const scale = Math.min(
      1,
      MAX_DIM / Math.max(width, meta.height ?? MAX_DIM)
    );

    const pipeline = sharp(buffer)
      .rotate()
      .resize(Math.round(width * scale));

    // try webp first
    const webp = await pipeline.clone().webp({ quality: 60 }).toBuffer();
    if (webp.length < buffer.length)
      return { buffer: webp, filename: `${Date.now()}-${baseName}.webp` };

    // try jpeg fallback
    const jpeg = await pipeline
      .clone()
      .jpeg({ quality: 70, mozjpeg: true })
      .toBuffer();
    if (jpeg.length < buffer.length)
      return { buffer: jpeg, filename: `${Date.now()}-${baseName}.jpg` };
    return null;
  } catch (err) {
    return null;
  }
}

export async function GET() {
  return NextResponse.json(
    { ok: true, path: "/api/panel/media-upload" },
    { status: 200 }
  );
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files");
    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files uploaded" }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const uploadedUrls: string[] = [];

    for (const fileLike of files) {
      const blob = fileLike as Blob & { name?: string; type?: string };
      const originalName = (blob as any).name || `upload-${Date.now()}.bin`;
      const mimeType = (blob as any).type || "";
      const buffer = Buffer.from(await blob.arrayBuffer());

      if (mimeType.startsWith("image/")) {
        const compressed = await tryCompressImage(buffer, originalName);
        if (compressed) {
          const outPath = path.join(
            uploadDir,
            safeFileName(compressed.filename)
          );
          fs.writeFileSync(outPath, compressed.buffer);
          uploadedUrls.push(`/uploads/${path.basename(outPath)}`);
          continue;
        }
      }

      // fallback: write original
      const outName = `${Date.now()}-${safeFileName(
        path.basename(originalName)
      )}`;
      const outPath = path.join(uploadDir, outName);
      fs.writeFileSync(outPath, buffer);
      uploadedUrls.push(`/uploads/${path.basename(outPath)}`);
    }

    console.log("media-upload: uploaded:", uploadedUrls);
    return NextResponse.json({ success: true, uploadedUrls }, { status: 200 });
  } catch (err: any) {
    console.error("media-upload error:", err?.stack ?? err);
    return NextResponse.json(
      { error: "Server error", detail: String(err) },
      { status: 500 }
    );
  }
}
