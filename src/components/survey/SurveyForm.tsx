"use client";

import { useMemo, useState } from "react";

import { PrimaryButton } from "@/components/ui/PrimaryButton";
import {
  buildProgressLabel,
  createAnswerPatch,
  getFirstStep,
  resolveNextStep,
} from "@/lib/surveys/engine";
import { INVALID_EMAIL_MESSAGE, validateStep } from "@/lib/surveys/validation";
import type {
  SubmitPayload,
  SurveyAnswers,
  SurveyConfig,
  SurveyResponseValue,
  SurveyStep,
} from "@/lib/surveys/types";

type SurveyFormProps = {
  survey: SurveyConfig;
};

function renderValidationMessage(error: string | null): string {
  if (!error) {
    return "";
  }

  return error === INVALID_EMAIL_MESSAGE ? INVALID_EMAIL_MESSAGE : "This cannot be left blank.";
}

export function SurveyForm({ survey }: SurveyFormProps) {
  const [currentStep, setCurrentStep] = useState<SurveyStep>(() => getFirstStep(survey));
  const [answers, setAnswers] = useState<SurveyAnswers>({});
  const [pathTaken, setPathTaken] = useState<string[]>([getFirstStep(survey).id]);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentValue = (answers[currentStep.id] ?? "") as SurveyResponseValue;
  const currentOtherText = (answers[`${currentStep.id}__otherText`] ?? "") as string;

  const progress = useMemo(() => buildProgressLabel(survey, currentStep), [survey, currentStep]);

  const canBack = pathTaken.length > 1 && currentStep.type !== "thank-you";

  function handleBack() {
    if (!canBack) {
      return;
    }

    const previousId = pathTaken[pathTaken.length - 2];
    const previousStep = survey.steps.find((step) => step.id === previousId);

    if (!previousStep) {
      return;
    }

    setPathTaken((prev) => prev.slice(0, -1));
    setCurrentStep(previousStep);
    setError(null);
  }

  function setValue(value: SurveyResponseValue) {
    setAnswers((prev) => ({
      ...prev,
      [currentStep.id]: value,
    }));
    setError(null);
  }

  function setOtherText(value: string) {
    setAnswers((prev) => ({
      ...prev,
      [`${currentStep.id}__otherText`]: value,
    }));
    setError(null);
  }

  async function submitPayload(payload: SubmitPayload) {
    const response = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to submit");
    }
  }

  async function handleNext() {
    if (currentStep.type === "thank-you") {
      return;
    }

    const validationError = validateStep(currentStep, currentValue, currentOtherText);

    if (validationError) {
      setError(renderValidationMessage(validationError));
      return;
    }

    const next = resolveNextStep(survey, currentStep, currentValue, currentOtherText);

    const patch = createAnswerPatch(currentStep, currentValue, currentOtherText);
    setAnswers((prev) => ({ ...prev, ...patch }));

    if (!next) {
      return;
    }

    setCurrentStep(next);
    setPathTaken((prev) => [...prev, next.id]);
    setError(null);

    if (next.type === "thank-you" && !isSubmitted) {
      setIsSubmitting(true);

      try {
        await submitPayload({
          surveySlug: survey.slug,
          submittedAt: new Date().toISOString(),
          pathTaken: [...pathTaken, next.id],
          answers: {
            ...answers,
            ...patch,
          },
        });
        setIsSubmitted(true);
      } catch {
        setError("Submission failed. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  }

  return (
    <section className="survey-shell">
      <div className="survey-panel">
        <div className="survey-panel__topline">
          <p className="eyebrow">{survey.theme.heroEyebrow}</p>
          {survey.showCounter && currentStep.type !== "thank-you" ? (
            <p className="counter">
              {progress.current}/{progress.total}
            </p>
          ) : null}
        </div>

        {survey.introBanner ? <p className="intro-banner">{survey.introBanner}</p> : null}

        <header className="survey-heading">
          <h1>{currentStep.title}</h1>
          {currentStep.description ? <p>{currentStep.description}</p> : null}
        </header>

        {currentStep.type === "long-text" ? (
          <textarea
            value={typeof currentValue === "string" ? currentValue : ""}
            onChange={(event) => setValue(event.target.value)}
            placeholder={currentStep.placeholder ?? ""}
            className="field textarea"
          />
        ) : null}

        {currentStep.type === "email" ? (
          <input
            value={typeof currentValue === "string" ? currentValue : ""}
            onChange={(event) => setValue(event.target.value)}
            placeholder={currentStep.placeholder ?? ""}
            className="field"
            type="email"
          />
        ) : null}

        {currentStep.type === "single-choice" ? (
          <fieldset className="choices">
            {currentStep.options.map((option) => {
              const checked = currentValue === option.value;

              return (
                <label key={option.id} className={`choice ${checked ? "is-selected" : ""}`}>
                  <input
                    type="radio"
                    checked={checked}
                    onChange={() => setValue(option.value)}
                    name={currentStep.id}
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}

            {currentStep.options.some((option) => option.requiresText && currentValue === option.value) ? (
              <input
                value={currentOtherText}
                onChange={(event) => setOtherText(event.target.value)}
                placeholder="Write your answer"
                className="field"
              />
            ) : null}
          </fieldset>
        ) : null}

        {currentStep.type === "checkbox" ? (
          <fieldset className="choices">
            {currentStep.options.map((option) => {
              const selected = Array.isArray(currentValue)
                ? currentValue.includes(option.value)
                : false;

              return (
                <label key={option.id} className={`choice ${selected ? "is-selected" : ""}`}>
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={(event) => {
                      const currentArray = Array.isArray(currentValue) ? currentValue : [];

                      if (event.target.checked) {
                        setValue([...currentArray, option.value]);
                        return;
                      }

                      setValue(currentArray.filter((item) => item !== option.value));
                    }}
                    name={currentStep.id}
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </fieldset>
        ) : null}

        {currentStep.type === "thank-you" ? (
          <div className="thank-you-block">
            {currentStep.description ? <p>{currentStep.description}</p> : null}
            {currentStep.rewardCode ? <code>{currentStep.rewardCode}</code> : null}
            {isSubmitting ? <p className="muted">Sending response...</p> : null}
            {isSubmitted ? <p className="muted">Response sent to webhook.</p> : null}
          </div>
        ) : null}

        {error ? <p className="validation-error">{error}</p> : null}

        <div className="survey-actions">
          {canBack ? (
            <button type="button" className="back-link" onClick={handleBack}>
              ← Back
            </button>
          ) : (
            <span />
          )}
          {currentStep.type !== "thank-you" ? (
            <PrimaryButton label="Next →" onClick={handleNext} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
