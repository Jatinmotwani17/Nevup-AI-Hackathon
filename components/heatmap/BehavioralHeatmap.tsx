"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { HEATMAP_COLORS } from "@/lib/constants";
import type { BehavioralMetricPoint } from "@/types/api";
import { HeatmapTooltip } from "@/components/heatmap/HeatmapTooltip";

interface BehavioralHeatmapProps {
  userId: string;
  points: BehavioralMetricPoint[];
  sessionIdByDate?: Record<string, string>;
}

interface TooltipState {
  point: BehavioralMetricPoint;
  x: number;
  y: number;
}

const CELL_SIZE = 14;
const GAP = 4;
const DAYS = 7;
const WEEKS = 13;

function colorForScore(score: number): string {
  if (score < 25) return HEATMAP_COLORS.empty;
  if (score < 50) return HEATMAP_COLORS.veryLow;
  if (score < 75) return HEATMAP_COLORS.low;
  if (score < 90) return HEATMAP_COLORS.medium;
  return HEATMAP_COLORS.high;
}

function scoreFromPoint(point: BehavioralMetricPoint): number {
  const adherence = Number.isFinite(point.avgPlanAdherence) ? point.avgPlanAdherence : 0;
  const normalizedAdherence = (adherence / 5) * 100;
  const winRateScore = Math.max(0, Math.min(point.winRate, 1)) * 100;
  return Math.round((normalizedAdherence * 0.7 + winRateScore * 0.3) * (point.tradeCount > 0 ? 1 : 0));
}

export function BehavioralHeatmap({
  userId,
  points,
  sessionIdByDate = {},
}: BehavioralHeatmapProps) {
  const router = useRouter();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const pointMap = useMemo(() => {
    const map = new Map<string, BehavioralMetricPoint>();
    for (const point of points) {
      const key = new Date(point.bucket).toISOString().slice(0, 10);
      map.set(key, point);
    }
    return map;
  }, [points]);

  const grid = useMemo(() => {
    const today = new Date();
    const cells: Array<{ date: Date; point?: BehavioralMetricPoint }> = [];

    for (let i = WEEKS * DAYS - 1; i >= 0; i -= 1) {
      const date = new Date(today);
      date.setUTCDate(today.getUTCDate() - i);
      const key = date.toISOString().slice(0, 10);
      cells.push({ date, point: pointMap.get(key) });
    }

    return cells;
  }, [pointMap]);

  const width = WEEKS * (CELL_SIZE + GAP);
  const height = DAYS * (CELL_SIZE + GAP);
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <section className="card relative overflow-x-auto p-5 fade-up">
      <h2 className="text-lg font-semibold">90-Day Behavioral Heatmap</h2>
      <p className="mt-1 text-sm text-slate-600">
        Darker green indicates stronger behavior score from win-rate and plan adherence.
      </p>

      <div className="mt-4 flex gap-2 text-xs text-slate-600" aria-label="Heatmap legend">
        <span>Low</span>
        {[0, 1, 2, 3, 4].map((i) => {
          const color = [
            HEATMAP_COLORS.empty,
            HEATMAP_COLORS.veryLow,
            HEATMAP_COLORS.low,
            HEATMAP_COLORS.medium,
            HEATMAP_COLORS.high,
          ][i];
          return <span key={color} className="h-4 w-4 rounded-sm" style={{ backgroundColor: color }} />;
        })}
        <span>High</span>
      </div>

      <div className="mt-4 grid grid-cols-[auto_1fr] gap-3">
        <div className="grid gap-[4px] pt-[2px] text-xs text-slate-500">
          {labels.map((label) => (
            <span key={label} className="h-[14px] leading-[14px]">
              {label}
            </span>
          ))}
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          width="100%"
          className="min-w-[240px]"
          role="img"
          aria-label="Behavioral heatmap grid"
        >
          {grid.map(({ date, point }, index) => {
            const day = (date.getUTCDay() + 6) % 7;
            const week = Math.floor(index / 7);
            const x = week * (CELL_SIZE + GAP);
            const y = day * (CELL_SIZE + GAP);
            const dateKey = date.toISOString().slice(0, 10);
            const score = point ? scoreFromPoint(point) : 0;
            const fill = colorForScore(score);

            const handleOpen = () => {
              const sessionId = sessionIdByDate[dateKey];
              if (sessionId) {
                router.push(`/dashboard/${userId}/sessions/${sessionId}/debrief`);
              }
            };

            return (
              <rect
                key={`${dateKey}-${index}`}
                x={x}
                y={y}
                width={CELL_SIZE}
                height={CELL_SIZE}
                rx={3}
                fill={fill}
                className="cursor-pointer"
                tabIndex={0}
                aria-label={`${date.toDateString()} behavior score ${score}`}
                onMouseEnter={(event) => {
                  if (!point) {
                    return;
                  }

                  setTooltip({
                    point,
                    x: event.clientX + 12,
                    y: event.clientY - 24,
                  });
                }}
                onMouseLeave={() => setTooltip(null)}
                onFocus={(event) => {
                  if (!point) {
                    return;
                  }

                  const bounds = event.currentTarget.getBoundingClientRect();
                  setTooltip({
                    point,
                    x: bounds.left + bounds.width,
                    y: bounds.top,
                  });
                }}
                onBlur={() => setTooltip(null)}
                onClick={handleOpen}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleOpen();
                  }
                }}
              />
            );
          })}
        </svg>
      </div>

      {tooltip ? <HeatmapTooltip point={tooltip.point} x={tooltip.x} y={tooltip.y} /> : null}
    </section>
  );
}
