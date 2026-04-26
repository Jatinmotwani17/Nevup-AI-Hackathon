import { CoachingPanel } from "@/components/coaching/CoachingPanel";

interface Step4CoachingProps {
  sessionId: string;
  token: string;
}

export function Step4Coaching({ sessionId, token }: Step4CoachingProps) {
  return (
    <section>
      <h2 className="text-xl font-bold">Step 4: Coaching Stream</h2>
      <p className="mt-2 text-sm text-slate-600">Read the live coaching stream before submitting your final debrief.</p>
      <div className="mt-4">
        <CoachingPanel sessionId={sessionId} token={token} />
      </div>
    </section>
  );
}
