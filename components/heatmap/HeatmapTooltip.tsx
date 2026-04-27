import type { BehavioralMetricPoint } from "@/types/api";

interface HeatmapTooltipProps {
  point: BehavioralMetricPoint;
  x: number;
  y: number;
}

export function HeatmapTooltip({ point, x, y }: HeatmapTooltipProps) {
  return (
    <div
      className="pointer-events-none absolute z-10 w-56 rounded-lg border border-slate-200 bg-white/90 p-3 text-xs shadow-lg"
      style={{ left: x, top: y }}
      role="tooltip"
    >
      <p className="font-semibold text-slate-900">{new Date(point.bucket).toDateString()}</p>
      <p className="mt-1 text-slate-600">Trades: {point.tradeCount}</p>
      <p className="text-slate-600">Win Rate: {(point.winRate * 100).toFixed(0)}%</p>
      <p className="text-slate-600">Avg Plan Adherence: {point.avgPlanAdherence.toFixed(1)}</p>
      <p className="text-slate-600">PnL: ${point.pnl.toFixed(2)}</p>
    </div>
  );
}
