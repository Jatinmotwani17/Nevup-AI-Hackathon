"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { submitDebrief } from "@/lib/api";
import type { DebriefInput, SessionSummary } from "@/types/api";
import { Step1TradeReplay } from "@/components/debrief/Step1TradeReplay";
import { Step2Emotions } from "@/components/debrief/Step2Emotions";
import { Step3PlanAdherence } from "@/components/debrief/Step3PlanAdherence";
import { Step4Coaching } from "@/components/debrief/Step4Coaching";
import { Step5Summary } from "@/components/debrief/Step5Summary";

interface DebriefWizardProps {
  userId: string;
  session: SessionSummary;
  token: string;
}

const STEPS = [
  "Trade Replay",
  "Emotions",
  "Plan",
  "Coaching",
  "Save",
] as const;

export function DebriefWizard({ userId, session, token }: DebriefWizardProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState<DebriefInput>({
    overallMood: "neutral",
    keyMistake: "",
    keyLesson: "",
    planAdherenceRating: 3,
    willReviewTomorrow: false,
  });

  const canContinue = useMemo(() => {
    if (step === 2) {
      return Boolean(form.overallMood);
    }
    if (step === 3) {
      return form.planAdherenceRating >= 1 && form.planAdherenceRating <= 5;
    }
    return true;
  }, [form.overallMood, form.planAdherenceRating, step]);

  const onSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await submitDebrief(session.sessionId, form, token);
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Debrief submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="card p-5"
      onKeyDown={(event) => {
        if (event.key === "Escape" && step > 1) {
          setStep((current) => current - 1);
        }
      }}
    >
      <ol className="mb-6 grid grid-cols-5 gap-2" aria-label="Debrief progress">
        {STEPS.map((label, index) => {
          const current = index + 1;
          const active = step >= current;
          return (
            <li key={label} className="text-center text-xs">
              <div className={`h-2 rounded-full ${active ? "bg-teal-700" : "bg-slate-200"}`} />
              <span className="mt-2 block text-slate-600">{label}</span>
            </li>
          );
        })}
      </ol>

      {step === 1 ? <Step1TradeReplay session={session} /> : null}
      {step === 2 ? (
        <Step2Emotions
          value={form.overallMood}
          onChange={(overallMood) => setForm((prev) => ({ ...prev, overallMood }))}
        />
      ) : null}
      {step === 3 ? (
        <Step3PlanAdherence
          keyMistake={form.keyMistake || ""}
          keyLesson={form.keyLesson || ""}
          rating={form.planAdherenceRating}
          onChange={(next) => setForm((prev) => ({
            ...prev,
            keyMistake: next.keyMistake ?? prev.keyMistake,
            keyLesson: next.keyLesson ?? prev.keyLesson,
            planAdherenceRating: next.rating ?? prev.planAdherenceRating,
          }))}
        />
      ) : null}
      {step === 4 ? <Step4Coaching sessionId={session.sessionId} token={token} /> : null}
      {step === 5 ? (
        <Step5Summary
          value={form}
          submitting={submitting}
          error={submitError}
          onToggleReview={(willReviewTomorrow) => setForm((prev) => ({ ...prev, willReviewTomorrow }))}
        />
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep((current) => Math.max(1, current - 1))}
          disabled={step === 1 || submitting}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold disabled:opacity-50"
        >
          Previous
        </button>

        <div className="flex items-center gap-2">
          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep((current) => Math.min(5, current + 1))}
              disabled={!canContinue}
              className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={onSubmit}
              disabled={submitting || submitted}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            >
              {submitted ? "Saved" : "Submit Debrief"}
            </button>
          )}

          <Link
            href={`/dashboard/${userId}`}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold"
          >
            Back to dashboard
          </Link>
        </div>
      </div>

      {submitted ? (
        <p className="mt-3 text-sm font-semibold text-emerald-700" role="status" aria-live="polite">
          Debrief submitted successfully.
        </p>
      ) : null}
    </section>
  );
}
