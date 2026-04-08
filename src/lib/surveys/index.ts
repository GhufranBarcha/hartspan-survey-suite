import { exitIntentSurvey } from "@/lib/surveys/configs/exitIntent";
import { newCustomerSurvey } from "@/lib/surveys/configs/newCustomer";
import { returningCustomerSurvey } from "@/lib/surveys/configs/returningCustomer";
import type { SurveyConfig, SurveySlug } from "@/lib/surveys/types";

const surveys: Record<SurveySlug, SurveyConfig> = {
  "exit-intent": exitIntentSurvey,
  "returning-customer": returningCustomerSurvey,
  "new-customer": newCustomerSurvey,
};

export function getSurveyBySlug(slug: string): SurveyConfig | null {
  if (!(slug in surveys)) {
    return null;
  }

  return surveys[slug as SurveySlug];
}

export function listSurveys(): SurveyConfig[] {
  return Object.values(surveys);
}
