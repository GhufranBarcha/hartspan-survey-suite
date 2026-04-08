import type { SurveyConfig } from "@/lib/surveys/types";

export const returningCustomerSurvey: SurveyConfig = {
  slug: "returning-customer",
  title: "Returning Customer Post-Purchase Survey",
  showCounter: true,
  theme: {
    heroEyebrow: "Hartspan Follow-Up",
    panelTitle: "Welcome back",
    panelSubtitle: "Your repeat orders help us refine what matters most.",
    accentLabel: "Returning Customer",
  },
  steps: [
    {
      id: "why-returned",
      type: "long-text",
      title:
        "Welcome back! Can you tell us why you decided to come back to shop with us again?",
      required: true,
      nextStepId: "extra-feedback",
      placeholder: "Share what brought you back",
    },
    {
      id: "extra-feedback",
      type: "long-text",
      title: "Do you have any questions for us or feedback about Khelp?",
      required: false,
      nextStepId: "thank-you",
      placeholder: "Optional",
    },
    {
      id: "thank-you",
      type: "thank-you",
      title: "Thank you!",
      description: "We appreciate your feedback and genuinely value you as a customer <3",
      required: false,
    },
  ],
};
