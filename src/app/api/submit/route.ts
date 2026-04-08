import { NextRequest } from "next/server";

import type { SubmitPayload } from "@/lib/surveys/types";
import { forwardToN8n } from "@/lib/webhook";

export async function POST(request: NextRequest) {
  let payload: SubmitPayload;

  try {
    payload = (await request.json()) as SubmitPayload;
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Invalid JSON body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!payload?.surveySlug || !payload?.submittedAt || !payload?.answers) {
    return new Response(
      JSON.stringify({ ok: false, error: "Missing required submission fields" }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  return forwardToN8n(payload);
}
