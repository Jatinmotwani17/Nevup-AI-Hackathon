import type { DebriefInput } from "@/types/api";

interface Step5SummaryProps {
  value: DebriefInput;
  submitting: boolean;
  error: string | null;
  onToggleReview: (next: boolean) => void;
}

export function Step5Summary({
  value,
  submitting,
  error,
  onToggleReview,
}: Step5SummaryProps) {
  return (
    <section>
      <h2 className="text-xl font-bold">Step 5: Save Debrief</h2>
      <p className="mt-2 text-sm text-slate-600">Review your answers and submit to complete this session.</p>

      <dl className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-white/70 p-4 text-sm">
        <div>
          <dt className="font-semibold text-slate-700">Mood</dt>
          <dd className="capitalize text-slate-600">{value.overallMood}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-700">Key mistake</dt>
          <dd className="text-slate-600">{value.keyMistake || "Not provided"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-700">Key lesson</dt>
          <dd className="text-slate-600">{value.keyLesson || "Not provided"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-700">Plan adherence</dt>
          <dd className="text-slate-600">{value.planAdherenceRating}/5</dd>
        </div>
      </dl>

      <label className="mt-4 flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={value.willReviewTomorrow}
          onChange={(event) => onToggleReview(event.target.checked)}
        />
        I will review tomorrow before opening new trades.
      </label>

      {submitting ? <p className="mt-3 text-sm text-slate-600">Submitting debrief...</p> : null}
      {error ? <p className="mt-3 text-sm font-semibold text-red-700">{error}</p> : null}
    </section>
  );
}
