<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Context — Hartspan Survey Suite

## Goal
Recreate three Zigpoll surveys in Next.js with Hartspan-matched UI and n8n webhook forwarding.

## Surveys
- `/survey/exit-intent`
- `/survey/returning-customer`
- `/survey/new-customer`

## Architecture
- Survey configs: `src/lib/surveys/configs/*`
- Flow engine: `src/lib/surveys/engine.ts`
- Validation: `src/lib/surveys/validation.ts`
- Shared UI: `src/components/survey/SurveyForm.tsx`
- API forwarder: `src/app/api/submit/route.ts`
- Webhook utility: `src/lib/webhook.ts`

## Environment
- Required: `N8N_WEBHOOK_URL`
- Example files: `.env.example`, `.env.examples`

## Design
See `theme.md` for palette, typography, spacing, and interaction guidance.
