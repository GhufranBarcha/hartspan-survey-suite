# Hartspan Survey Suite

Recreated Hartspan-branded survey flows in Next.js with config-driven validation/branching and n8n webhook submission.

## Included forms

- **Exit Intent Survey** (`/survey/exit-intent`)
- **Returning Customer Post-Purchase Survey** (`/survey/returning-customer`)
- **New Customer Post-Purchase Survey** (`/survey/new-customer`)

## Features

- Shared survey engine (no duplicated hardcoded form logic)
- Required/optional field handling
- Email validation and checkbox minimum selection
- Branching logic for attribution flow
- Thank-you/reward screen handling
- API forwarder for n8n webhook submission
- Hartspan-matched visual styling

## Project structure

- `src/lib/surveys/configs/*` — form definitions
- `src/lib/surveys/engine.ts` — step progression + branching
- `src/lib/surveys/validation.ts` — field validation rules
- `src/components/survey/SurveyForm.tsx` — shared interactive UI
- `src/app/survey/[slug]/page.tsx` — dynamic survey route
- `src/app/api/submit/route.ts` — webhook forward endpoint
- `src/lib/webhook.ts` — n8n forwarding utility
- `theme.md` — visual system notes and brand styling guidance

## Environment setup

Copy the example file and set your webhook URL:

```bash
cp .env.examples .env.local
```

Then edit `.env.local`:

```env
N8N_WEBHOOK_URL=https://your-n8n-domain/webhook/your-webhook-id
```

## Run locally

```bash
npm install
npm run dev
```

Open: `http://localhost:3000`

## Build and checks

```bash
npm run lint
npm run build
```

## Submission flow

Client form submission path:

`SurveyForm -> /api/submit -> src/lib/webhook.ts -> N8N_WEBHOOK_URL`

## Notes

- Webhook authentication is intentionally left flexible for your later config.
- If you want bearer/query auth, add it in `src/lib/webhook.ts` and document corresponding env vars.
