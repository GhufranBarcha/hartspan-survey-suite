import type { SubmitPayload } from "@/lib/surveys/types";

export async function forwardToN8n(payload: SubmitPayload): Promise<Response> {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  if (!webhookUrl) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: "Missing N8N_WEBHOOK_URL",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: "Webhook forward failed",
        status: response.status,
      }),
      {
        status: 502,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
