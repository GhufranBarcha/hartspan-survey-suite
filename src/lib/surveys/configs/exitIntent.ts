import type { SurveyConfig } from "@/lib/surveys/types";

export const exitIntentSurvey: SurveyConfig = {
  slug: "exit-intent",
  title: "Exit Intent Survey",
  introBanner: "Get 10% off your next order by completing this survey!",
  showCounter: true,
  theme: {
    heroEyebrow: "Hartspan Feedback",
    panelTitle: "Before you go",
    panelSubtitle: "A 30-second check-in to help us improve your experience.",
    accentLabel: "Exit Intent",
  },
  steps: [
    {
      id: "reason",
      type: "long-text",
      title: "Before you go",
      description: "What's your primary reason for not purchasing today?",
      required: true,
      nextStepId: "email",
      placeholder: "Tell us in your own words",
    },
    {
      id: "email",
      type: "email",
      title: "What is your email address?",
      required: true,
      nextStepId: "thank-you",
      placeholder: "you@example.com",
    },
    {
      id: "thank-you",
      type: "thank-you",
      title: "Thank you!",
      description:
        "We really appreciate your feedback! If you want to make a purchase later on, use the code below for 10% off your order.",
      required: false,
      rewardCode: "KHELP10",
    },
  ],
};
