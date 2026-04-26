import type { Mood } from "@/types/api";

const moodOptions: Mood[] = ["calm", "anxious", "greedy", "fearful", "neutral"];

interface Step2EmotionsProps {
  value: Mood;
  onChange: (value: Mood) => void;
}

export function Step2Emotions({ value, onChange }: Step2EmotionsProps) {
  return (
    <section>
      <h2 className="text-xl font-bold">Step 2: Emotions</h2>
      <p className="mt-2 text-sm text-slate-600">Choose the mood that best describes your overall session.</p>

      <fieldset className="mt-4 space-y-3" aria-label="Overall session mood">
        {moodOptions.map((mood) => {
          const selected = value === mood;
          return (
            <label
              key={mood}
              className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-3 ${
                selected ? "border-teal-700 bg-teal-50" : "border-slate-300 bg-white"
              }`}
            >
              <span className="font-medium capitalize">{mood}</span>
              <input
                type="radio"
                name="overallMood"
                value={mood}
                checked={selected}
                onChange={() => onChange(mood)}
              />
            </label>
          );
        })}
      </fieldset>
    </section>
  );
}
