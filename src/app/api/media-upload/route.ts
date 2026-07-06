import { NextRequest, NextResponse } from "next/server";
import { IMAGE_INTENT_MAP, IntentKey } from "@/shared/constants";

const API_BASE = "https://pjus8qgb88.execute-api.ap-south-1.amazonaws.com";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, intentKey, tempId, files } = body;

    if (!(intentKey in IMAGE_INTENT_MAP)) {
      return NextResponse.json(
        { message: "Invalid intent key" },
        { status: 400 },
      );
    }

    const apiIntent = IMAGE_INTENT_MAP[intentKey as IntentKey];

    const res = await fetch(`${API_BASE}/media/upload-url`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        intent: apiIntent,
        tempId: tempId,
        files,
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to get upload URLs");
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Upload URL error" },
      { status: 500 },
    );
  }
}
