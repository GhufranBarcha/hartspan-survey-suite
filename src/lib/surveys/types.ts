export type SurveySlug = "exit-intent" | "returning-customer" | "new-customer";

export type FieldType = "long-text" | "email" | "single-choice" | "checkbox" | "thank-you";

export type Option = {
  id: string;
  label: string;
  value: string;
  nextStepId?: string;
  requiresText?: boolean;
};

export type StepBase = {
  id: string;
  type: FieldType;
  title: string;
  description?: string;
  required: boolean;
  nextStepId?: string;
};

export type LongTextStep = StepBase & {
  type: "long-text";
  placeholder?: string;
};

export type EmailStep = StepBase & {
  type: "email";
  placeholder?: string;
};

export type SingleChoiceStep = StepBase & {
  type: "single-choice";
  options: Option[];
  randomizeOptions?: boolean;
};

export type CheckboxStep = StepBase & {
  type: "checkbox";
  options: Option[];
  minSelections?: number;
};

export type ThankYouStep = StepBase & {
  type: "thank-you";
  rewardCode?: string;
};

export type SurveyStep =
  | LongTextStep
  | EmailStep
  | SingleChoiceStep
  | CheckboxStep
  | ThankYouStep;

export type SurveyTheme = {
  heroEyebrow: string;
  panelTitle: string;
  panelSubtitle: string;
  accentLabel: string;
};

export type SurveyConfig = {
  slug: SurveySlug;
  title: string;
  introBanner?: string;
  showCounter: boolean;
  theme: SurveyTheme;
  steps: SurveyStep[];
};

export type SurveyResponseValue = string | string[];

export type SurveyAnswers = Record<string, SurveyResponseValue>;

export type SubmitPayload = {
  surveySlug: SurveySlug;
  submittedAt: string;
  pathTaken: string[];
  answers: SurveyAnswers;
};
