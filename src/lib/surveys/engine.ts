import type {
  SurveyAnswers,
  SurveyConfig,
  SurveyResponseValue,
  SurveyStep,
} from "@/lib/surveys/types";

export function getFirstStep(survey: SurveyConfig): SurveyStep {
  return survey.steps[0];
}

export function getStepById(survey: SurveyConfig, stepId: string): SurveyStep | null {
  return survey.steps.find((step) => step.id === stepId) ?? null;
}

export function getStepIndex(survey: SurveyConfig, stepId: string): number {
  return survey.steps.findIndex((step) => step.id === stepId);
}

function resolveSequentialStep(survey: SurveyConfig, currentStepId: string): SurveyStep | null {
  const currentIndex = getStepIndex(survey, currentStepId);

  if (currentIndex === -1) {
    return null;
  }

  return survey.steps[currentIndex + 1] ?? null;
}

export function resolveNextStep(
  survey: SurveyConfig,
  currentStep: SurveyStep,
  value: SurveyResponseValue,
  otherText?: string
): SurveyStep | null {
  if (currentStep.type === "thank-you") {
    return null;
  }

  if (currentStep.type === "single-choice") {
    const selected = currentStep.options.find((option) => option.value === value);

    if (selected?.requiresText && !otherText?.trim()) {
      return null;
    }

    if (selected?.nextStepId) {
      return getStepById(survey, selected.nextStepId);
    }
  }

  if (currentStep.nextStepId) {
    return getStepById(survey, currentStep.nextStepId);
  }

  return resolveSequentialStep(survey, currentStep.id);
}

export function buildProgressLabel(
  survey: SurveyConfig,
  currentStep: SurveyStep
): { current: number; total: number } {
  const visibleSteps = survey.steps.filter((step) => step.type !== "thank-you");
  const current = Math.max(
    visibleSteps.findIndex((step) => step.id === currentStep.id) + 1,
    1
  );

  return {
    current,
    total: visibleSteps.length,
  };
}

export function createAnswerPatch(
  step: SurveyStep,
  value: SurveyResponseValue,
  otherText: string
): SurveyAnswers {
  if (step.type === "single-choice") {
    const selected = step.options.find((option) => option.value === value);

    if (selected?.requiresText) {
      return {
        [step.id]: value,
        [`${step.id}__otherText`]: otherText,
      };
    }
  }

  return {
    [step.id]: value,
  };
}
