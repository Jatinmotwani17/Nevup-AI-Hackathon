interface Step3PlanAdherenceProps {
  keyMistake: string;
  keyLesson: string;
  rating: number;
  onChange: (next: { keyMistake?: string; keyLesson?: string; rating?: number }) => void;
}

export function Step3PlanAdherence({
  keyMistake,
  keyLesson,
  rating,
  onChange,
}: Step3PlanAdherenceProps) {
  return (
    <section>
      <h2 className="text-xl font-bold">Step 3: Plan & Learning</h2>
      <p className="mt-2 text-sm text-slate-600">Capture one mistake, one lesson, and your plan adherence score.</p>

      <div className="mt-4 space-y-4">
        <label className="block text-sm font-semibold text-slate-700">
          Key mistake
          <textarea
            value={keyMistake}
            onChange={(event) => onChange({ keyMistake: event.target.value })}
            rows={3}
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            maxLength={1000}
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Key lesson
          <textarea
            value={keyLesson}
            onChange={(event) => onChange({ keyLesson: event.target.value })}
            rows={3}
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            maxLength={1000}
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Plan adherence: {rating}/5
          <input
            type="range"
            min={1}
            max={5}
            step={1}
            value={rating}
            onChange={(event) => onChange({ rating: Number(event.target.value) })}
            className="mt-2 w-full"
          />
        </label>
      </div>
    </section>
  );
}
