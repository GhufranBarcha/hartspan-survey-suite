import type { SurveyConfig } from "@/lib/surveys/types";

export const newCustomerSurvey: SurveyConfig = {
  slug: "new-customer",
  title: "New Customer Post-Purchase Survey",
  showCounter: true,
  theme: {
    heroEyebrow: "Hartspan First Order",
    panelTitle: "New Customer",
    panelSubtitle: "Help us understand your path to purchase.",
    accentLabel: "Attribution + Motivation",
  },
  steps: [
    {
      id: "attribution",
      type: "single-choice",
      title: "How did you hear about us?",
      required: true,
      randomizeOptions: true,
      options: [
        { id: "friend", label: "Friend", value: "friend", nextStepId: "other-solutions" },
        { id: "doctor", label: "Doctor", value: "doctor" },
        { id: "facebook", label: "Facebook", value: "facebook", nextStepId: "purchase-reason" },
        { id: "instagram", label: "Instagram", value: "instagram", nextStepId: "purchase-reason" },
        { id: "tiktok", label: "TikTok", value: "tiktok", nextStepId: "purchase-reason" },
        { id: "google", label: "Google", value: "google", nextStepId: "other-solutions" },
        {
          id: "other",
          label: "Other? Write it in!",
          value: "other",
          requiresText: true,
        },
      ],
    },
    {
      id: "purchase-reason",
      type: "long-text",
      title: "What made you want to purchase?",
      required: true,
      nextStepId: "other-solutions",
      placeholder: "Tell us what drove your decision",
    },
    {
      id: "other-solutions",
      type: "long-text",
      title: "What other reflux solutions have you tried or are you currently using?",
      required: true,
      nextStepId: "first-heard",
      placeholder: "Share what you've tried before",
    },
    {
      id: "first-heard",
      type: "single-choice",
      title: "When did you first hear about Khelp?",
      required: true,
      nextStepId: "friction",
      options: [
        { id: "today", label: "Today", value: "today" },
        {
          id: "1-2-weeks",
          label: "Within the last 1-2 weeks",
          value: "within-the-last-1-2-weeks",
        },
        {
          id: "months-ago",
          label: "Many weeks or months ago",
          value: "many-weeks-or-months-ago",
        },
      ],
    },
    {
      id: "friction",
      type: "long-text",
      title: "Did anything almost stop you from purchasing?",
      required: false,
      nextStepId: "medication",
      placeholder: "Optional",
    },
    {
      id: "medication",
      type: "checkbox",
      title: "Are you currently taking any PPIs or other acid-blocking medications?",
      required: true,
      minSelections: 1,
      nextStepId: "thank-you",
      options: [
        { id: "yes", label: "Yes", value: "yes" },
        { id: "no", label: "No", value: "no" },
      ],
    },
    {
      id: "thank-you",
      type: "thank-you",
      title: "Thank you!",
      description: "We really appreciate your feedback :)",
      required: false,
    },
  ],
};
