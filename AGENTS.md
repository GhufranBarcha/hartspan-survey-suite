# Agent Notes — Hartspan Survey Suite

## Project purpose
Recreate three Zigpoll surveys in a reusable Next.js survey engine, styled to match Hartspan branding, and submit responses to an n8n webhook.

## Core architecture
- Config-driven surveys: `src/lib/surveys/configs/*`
- Survey engine (flow/branching): `src/lib/surveys/engine.ts`
- Validation rules: `src/lib/surveys/validation.ts`
- Shared UI renderer: `src/components/survey/SurveyForm.tsx`
- Dynamic route per survey: `src/app/survey/[slug]/page.tsx`
- Submission endpoint: `src/app/api/submit/route.ts`
- Webhook forwarding utility: `src/lib/webhook.ts`

## Active survey routes
- `/survey/exit-intent`
- `/survey/returning-customer`
- `/survey/new-customer`

## Environment
Required:
- `N8N_WEBHOOK_URL`

Examples:
- `.env.example`
- `.env.examples`

## Design reference
See `theme.md` for the Hartspan-aligned visual system (palette, typography, layout, interaction style).
