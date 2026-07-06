import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { spawnSync } from "child_process";

let fluentFfmpeg: any;
try {
  fluentFfmpeg = require("fluent-ffmpeg");
} catch (e) {
  console.warn("fluent-ffmpeg not available:", e);
}

function formatSize(sizeBytes: number) {
  const kb = sizeBytes / 1024;
  const mb = kb / 1024;
  return {
    bytes: sizeBytes,
    kb: Number(kb.toFixed(2)),
    mb: Number(mb.toFixed(2)),
  };
}

async function getFfmpegPath(): Promise<string | null> {
  const envP = process.env.FFMPEG_PATH;
  if (envP && fs.existsSync(envP)) return envP;

  try {
    const mod = await import("ffmpeg-static");
    const p = (mod && (mod as any).default) || (mod as any);
    if (p && fs.existsSync(p)) return p;
  } catch (e) {}

  try {
    const res = spawnSync("ffmpeg", ["-version"], { encoding: "utf8" });
    if (res.status === 0 || (res.stdout && res.stdout.includes("ffmpeg"))) {
      return "ffmpeg";
    }
  } catch (e) {}

  return null;
}

export const runtime = "nodejs";

export async function POST(request: Request) {
  const THRESHOLD_BYTES = 3 * 1024 * 1024; // 3 MB
  try {
    const ffmpegPath = await getFfmpegPath();
    if (fluentFfmpeg && ffmpegPath && fluentFfmpeg.setFfmpegPath) {
      fluentFfmpeg.setFfmpegPath(ffmpegPath);
    }

    const fd = await request.formData();
    const file = fd.get("video") as File | null;
    const trimVal = fd.get("trimSeconds");
    const trimSeconds = trimVal ? Number(String(trimVal)) : null;
    const clientSkip = String(fd.get("skipCompress") ?? "false") === "true";

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const tmpDir = path.join(process.cwd(), "tmp");
    if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });
    const uid = randomUUID();
    const name = (file as any).name ?? `${uid}.mp4`;
    const ext = path.extname(name) || ".mp4";
    const inputPath = path.join(tmpDir, `${uid}-in${ext}`);
    const outputPath = path.join(tmpDir, `${uid}-out${ext}`);
    const publicOut = path.join(
      process.cwd(),
      "public",
      `compressed-${uid}${ext}`
    );
    const publicUrl = `/compressed-${uid}${ext}`;

    // write uploaded file to disk
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(inputPath, buffer);

    const inStats = fs.statSync(inputPath);
    const originalSize = formatSize(inStats.size);

    const shouldSkipBecauseSmall = inStats.size <= THRESHOLD_BYTES;
    if (shouldSkipBecauseSmall || clientSkip) {
      // If trimming requested and ffmpeg available -> do a fast copy-trim (no re-encode)
      if (trimSeconds && ffmpegPath && fluentFfmpeg) {
        await new Promise<void>((resolve, reject) => {
          const cmd = fluentFfmpeg(inputPath)
            .outputOptions([`-c`, `copy`, `-t`, String(trimSeconds)])
            .on("start", (c: string) =>
              console.log("ffmpeg (copy-trim) cmd:", c)
            )
            .on("end", () => resolve())
            .on("error", (err: any) => reject(err))
            .save(outputPath);
        });
        // copy to public
        fs.copyFileSync(outputPath, publicOut);
        const outStats = fs.statSync(outputPath);
        const compressedSize = formatSize(outStats.size);
        const reducedPercent = Number(
          (((inStats.size - outStats.size) / inStats.size) * 100).toFixed(2)
        );
        // cleanup
        try {
          fs.unlinkSync(inputPath);
          fs.unlinkSync(outputPath);
        } catch (e) {}
        return NextResponse.json({
          message: "Skipped re-encoding (below threshold) — did copy-trim.",
          originalSize,
          compressedSize,
          reducedPercent,
          compressedUrl: publicUrl,
        });
      }
      fs.copyFileSync(inputPath, publicOut);
      const compressedSize = formatSize(inStats.size);
      try {
        fs.unlinkSync(inputPath);
      } catch (e) {}
      return NextResponse.json({
        message: "Skipped compression (file <= 3 MB).",
        originalSize,
        compressedSize,
        reducedPercent: 0,
        compressedUrl: publicUrl,
      });
    }

    // Otherwise proceed with normal compression flow
    await new Promise<void>((resolve, reject) => {
      const command = fluentFfmpeg
        ? fluentFfmpeg(inputPath)
            .videoCodec("libx264")
            .audioCodec("aac")
            .audioBitrate("128k")
            .outputOptions(["-crf", "40", "-preset", "medium"])
        : null;

      if (!command) {
        fs.copyFileSync(inputPath, publicOut);
        resolve();
        return;
      }

      if (trimSeconds && Number.isFinite(trimSeconds) && trimSeconds > 0) {
        try {
          if (typeof (command as any).duration === "function") {
            (command as any).duration(trimSeconds);
          } else {
            command.outputOptions([`-t`, String(trimSeconds)]);
          }
          console.log(`Trimming to first ${trimSeconds} seconds.`);
        } catch (err) {
          command.outputOptions([`-t`, String(trimSeconds)]);
          console.log(`Trimming (fallback) to first ${trimSeconds} seconds.`);
        }
      }

      command
        .on("start", (cmd: string) => console.log("ffmpeg cmd:", cmd))
        // .on("progress", (p: any) => {
        //   if (p.percent)
        //     console.log("ffmpeg progress:", p.percent.toFixed(2) + "%");
        // })
        .on("end", () => {
          console.log("ffmpeg finished:", outputPath);
          resolve();
        })
        .on("error", (err: any, stdout: string, stderr: string) => {
          console.error("ffmpeg failed:", err);
          console.error("stdout:", stdout);
          console.error("stderr:", stderr);
          reject(err || new Error("ffmpeg error"));
        })
        .save(outputPath);
    });

    // finalize
    const outStats = fs.statSync(outputPath);
    const compressedSize = formatSize(outStats.size);
    const reducedPercent = Number(
      (((inStats.size - outStats.size) / inStats.size) * 100).toFixed(2)
    );
    fs.copyFileSync(outputPath, publicOut);

    // cleanup tmp files
    try {
      fs.unlinkSync(inputPath);
      fs.unlinkSync(outputPath);
    } catch (e) {
      console.warn("cleanup issue:", e);
    }

    return NextResponse.json({
      message: "Compression successful",
      originalSize,
      compressedSize,
      reducedPercent,
      compressedUrl: publicUrl,
    });
  } catch (err: any) {
    console.error("Compression handler error:", err);
    return NextResponse.json(
      { error: String(err.message || err) },
      { status: 500 }
    );
  }
}
