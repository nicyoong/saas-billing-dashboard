import { cn } from "@/lib/utils";
import type { CohortData } from "@/lib/types";

interface CohortHeatmapProps {
  data: CohortData[];
  className?: string;
}

const COLOR_STOPS = [
  "bg-emerald-950",
  "bg-emerald-900",
  "bg-emerald-800",
  "bg-emerald-700",
  "bg-emerald-600",
  "bg-emerald-500",
  "bg-emerald-400",
];

function getCellColor(rate: number, steps = 7): string {
  const idx = Math.min(Math.floor(rate * steps), steps - 1);
  return cn(COLOR_STOPS[idx] || COLOR_STOPS[COLOR_STOPS.length - 1]);
}

export function CohortHeatmap({ data, className }: CohortHeatmapProps) {
  const months = data[0]?.data.length ?? 0;

  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-surface px-2 py-2 text-xs font-medium text-gray-400 text-left w-24">
              Cohort
            </th>
            {Array.from({ length: months }, (_, i) => (
              <th
                key={i}
                className="px-2 py-2 text-xs font-medium text-gray-500 text-center min-w-[3rem]"
              >
                M{i + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIdx) => (
            <tr key={row.cohort} className="group">
              <td
                className={cn(
                  "sticky left-0 z-10 bg-surface group-hover:bg-surface-muted px-2 py-2 text-xs font-medium text-gray-300 border-r border-border",
                  rowIdx === data.length - 1 && "border-b-0"
                )}
              >
                {row.cohort}
              </td>
              {row.data.map((rate, colIdx) => (
                <td
                  key={colIdx}
                  className="px-1 py-1 text-center"
                >
                  <div
                    className={cn(
                      "w-full aspect-square rounded-sm flex items-center justify-center",
                      getCellColor(rate),
                      "transition-opacity hover:opacity-90"
                    )}
                    title={`${row.cohort} → M${colIdx + 1}: ${(rate * 100).toFixed(0)}%`}
                  >
                    <span className="text-[10px] font-mono text-white/80">
                      {(rate * 100).toFixed(0)}%
                    </span>
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center gap-1 mt-3 justify-end">
        <span className="text-xs text-gray-500 mr-1">0%</span>
        {Array.from({ length: 7 }, (_, i) => (
          <div
            key={i}
            className={cn(
              "w-4 h-3 rounded-sm",
              getCellColor((i + 1) / 7)
            )}
          />
        ))}
        <span className="text-xs text-gray-500 ml-1">100%</span>
      </div>
    </div>
  );
}
