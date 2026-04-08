import { z } from "zod";

import type {
  CheckboxStep,
  EmailStep,
  LongTextStep,
  SingleChoiceStep,
  SurveyStep,
} from "@/lib/surveys/types";

export const REQUIRED_FIELD_MESSAGE = "This cannot be left blank.";
export const INVALID_EMAIL_MESSAGE = "Please enter a valid email.";

function validateLongText(step: LongTextStep, value: unknown): string | null {
  if (!step.required && (value === undefined || value === "")) {
    return null;
  }

  const schema = z
    .string()
    .trim()
    .min(step.required ? 1 : 0, REQUIRED_FIELD_MESSAGE);

  const result = schema.safeParse(value ?? "");
  return result.success ? null : REQUIRED_FIELD_MESSAGE;
}

function validateEmail(step: EmailStep, value: unknown): string | null {
  if (!step.required && (value === undefined || value === "")) {
    return null;
  }

  const valueSchema = z
    .string()
    .trim()
    .min(step.required ? 1 : 0, REQUIRED_FIELD_MESSAGE)
    .email(INVALID_EMAIL_MESSAGE);

  const result = valueSchema.safeParse(value ?? "");

  if (result.success) {
    return null;
  }

  const issue = result.error.issues[0];
  return issue?.message ?? INVALID_EMAIL_MESSAGE;
}

function validateSingleChoice(
  step: SingleChoiceStep,
  value: unknown,
  otherTextValue: unknown
): string | null {
  const parsed = z.string().safeParse(value ?? "");

  if (!parsed.success || !parsed.data) {
    return step.required ? REQUIRED_FIELD_MESSAGE : null;
  }

  const chosen = step.options.find((option) => option.value === parsed.data);

  if (!chosen) {
    return REQUIRED_FIELD_MESSAGE;
  }

  if (chosen.requiresText) {
    const other = z
      .string()
      .trim()
      .min(1, REQUIRED_FIELD_MESSAGE)
      .safeParse(otherTextValue ?? "");

    if (!other.success) {
      return REQUIRED_FIELD_MESSAGE;
    }
  }

  return null;
}

function validateCheckbox(step: CheckboxStep, value: unknown): string | null {
  const arr = z.array(z.string()).safeParse(value ?? []);

  if (!arr.success) {
    return REQUIRED_FIELD_MESSAGE;
  }

  const min = step.required
    ? Math.max(step.minSelections ?? 1, 1)
    : step.minSelections ?? 0;

  if (arr.data.length < min) {
    return REQUIRED_FIELD_MESSAGE;
  }

  return null;
}

export function validateStep(
  step: SurveyStep,
  value: unknown,
  otherTextValue?: unknown
): string | null {
  if (step.type === "thank-you") {
    return null;
  }

  if (step.type === "long-text") {
    return validateLongText(step, value);
  }

  if (step.type === "email") {
    return validateEmail(step, value);
  }

  if (step.type === "single-choice") {
    return validateSingleChoice(step, value, otherTextValue);
  }

  return validateCheckbox(step, value);
}
