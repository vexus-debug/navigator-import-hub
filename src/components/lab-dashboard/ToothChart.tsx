import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/**
 * FDI (ISO 3950) tooth-numbering picker.
 *
 * Quadrants (looking at the patient):
 *   Upper Right (1x): 18 17 16 15 14 13 12 11
 *   Upper Left  (2x): 21 22 23 24 25 26 27 28
 *   Lower Left  (3x): 38 37 36 35 34 33 32 31
 *   Lower Right (4x): 48 47 46 45 44 43 42 41
 *
 * Last digit → tooth type:
 *   1 Central incisor · 2 Lateral incisor · 3 Canine ·
 *   4 1st premolar · 5 2nd premolar · 6 1st molar ·
 *   7 2nd molar · 8 3rd molar
 */

const UPPER_RIGHT = [18, 17, 16, 15, 14, 13, 12, 11];
const UPPER_LEFT = [21, 22, 23, 24, 25, 26, 27, 28];
const LOWER_LEFT = [38, 37, 36, 35, 34, 33, 32, 31];
const LOWER_RIGHT = [48, 47, 46, 45, 44, 43, 42, 41];

const TOOTH_TYPE_LABEL: Record<number, string> = {
  1: "Central Incisor",
  2: "Lateral Incisor",
  3: "Canine",
  4: "1st Premolar",
  5: "2nd Premolar",
  6: "1st Molar",
  7: "2nd Molar",
  8: "3rd Molar",
};

export function toothLabel(code: number | string): string {
  const n = typeof code === "string" ? parseInt(code, 10) : code;
  if (!Number.isFinite(n)) return String(code);
  const type = TOOTH_TYPE_LABEL[n % 10] || "";
  return `${n} · ${type}`;
}

export function parseSelectedTeeth(value?: string | null): number[] {
  if (!value) return [];
  return value
    .split(/[,\s]+/)
    .map((s) => parseInt(s.trim(), 10))
    .filter((n) => Number.isFinite(n) && n >= 11 && n <= 48);
}

export function serializeSelectedTeeth(teeth: number[]): string {
  return teeth
    .slice()
    .sort((a, b) => a - b)
    .join(",");
}

interface ToothProps {
  code: number;
  selected: boolean;
  readOnly?: boolean;
  onToggle: (code: number) => void;
}

function Tooth({ code, selected, readOnly, onToggle }: ToothProps) {
  return (
    <button
      type="button"
      disabled={readOnly}
      onClick={() => onToggle(code)}
      title={toothLabel(code)}
      aria-pressed={selected}
      aria-label={`Tooth ${code} — ${TOOTH_TYPE_LABEL[code % 10]}`}
      className={cn(
        "group relative flex h-11 w-9 shrink-0 flex-col items-center justify-center rounded-md border text-[10px] font-medium transition-all",
        "sm:h-12 sm:w-10 sm:text-xs",
        selected
          ? "border-primary bg-primary text-primary-foreground shadow-sm scale-[1.03]"
          : "border-border bg-background text-foreground hover:border-primary/60 hover:bg-primary/5",
        readOnly && "cursor-default opacity-90 hover:bg-background hover:border-border",
      )}
    >
      <ToothIcon selected={selected} />
      <span className="mt-0.5 leading-none">{code}</span>
    </button>
  );
}

function ToothIcon({ selected }: { selected: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-4 w-4 sm:h-5 sm:w-5", selected ? "text-primary-foreground" : "text-muted-foreground")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 3.5c-2.2 0-3.6 1.7-3.6 4 0 2 .8 3.4 1.2 5 .3 1.4.3 3 .6 5 .3 1.7 1 3 1.9 3 1.1 0 1.2-2 1.6-3.6.3-1.3.7-2.4 2.3-2.4s2 1.1 2.3 2.4c.4 1.6.5 3.6 1.6 3.6.9 0 1.6-1.3 1.9-3 .3-2 .3-3.6.6-5 .4-1.6 1.2-3 1.2-5 0-2.3-1.4-4-3.6-4-1.6 0-2.4.9-4 .9s-2.4-.9-4-.9Z" />
    </svg>
  );
}

interface Props {
  value: number[];
  onChange?: (teeth: number[]) => void;
  readOnly?: boolean;
  compact?: boolean;
  showLegend?: boolean;
}

export function ToothChart({ value, onChange, readOnly, compact, showLegend = true }: Props) {
  const selectedSet = useMemo(() => new Set(value), [value]);

  const toggle = (code: number) => {
    if (readOnly || !onChange) return;
    const next = new Set(selectedSet);
    if (next.has(code)) next.delete(code);
    else next.add(code);
    onChange(Array.from(next).sort((a, b) => a - b));
  };

  const clear = () => onChange?.([]);
  const selectAll = (codes: number[]) => {
    if (!onChange) return;
    const next = new Set(selectedSet);
    codes.forEach((c) => next.add(c));
    onChange(Array.from(next).sort((a, b) => a - b));
  };

  const rowClass = "flex items-center justify-center gap-1";

  return (
    <div className={cn("rounded-lg border bg-card p-3", compact && "p-2")}>
      {/* Header */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          FDI Tooth Chart
        </div>
        {!readOnly && (
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-[10px]">
              {value.length} selected
            </Badge>
            {value.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-[11px]"
                onClick={clear}
              >
                Clear
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Quadrant labels */}
      <div className="mb-1 grid grid-cols-2 gap-2 text-[10px] font-medium text-muted-foreground">
        <div className="flex items-center justify-between px-1">
          <span>Upper Right</span>
          {!readOnly && (
            <button
              type="button"
              onClick={() => selectAll(UPPER_RIGHT)}
              className="text-[10px] text-primary hover:underline"
            >
              + all
            </button>
          )}
        </div>
        <div className="flex items-center justify-between px-1">
          {!readOnly && (
            <button
              type="button"
              onClick={() => selectAll(UPPER_LEFT)}
              className="text-[10px] text-primary hover:underline"
            >
              + all
            </button>
          )}
          <span className="ml-auto">Upper Left</span>
        </div>
      </div>

      {/* Upper arch */}
      <div className="flex items-center justify-center gap-2">
        <div className={rowClass}>
          {UPPER_RIGHT.map((code) => (
            <Tooth
              key={code}
              code={code}
              selected={selectedSet.has(code)}
              readOnly={readOnly}
              onToggle={toggle}
            />
          ))}
        </div>
        <div className="h-10 w-px bg-border" aria-hidden />
        <div className={rowClass}>
          {UPPER_LEFT.map((code) => (
            <Tooth
              key={code}
              code={code}
              selected={selectedSet.has(code)}
              readOnly={readOnly}
              onToggle={toggle}
            />
          ))}
        </div>
      </div>

      {/* Midline */}
      <div className="my-2 flex items-center gap-2 px-1">
        <div className="h-px flex-1 bg-border" />
        <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Midline</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Lower arch */}
      <div className="flex items-center justify-center gap-2">
        <div className={rowClass}>
          {LOWER_RIGHT.map((code) => (
            <Tooth
              key={code}
              code={code}
              selected={selectedSet.has(code)}
              readOnly={readOnly}
              onToggle={toggle}
            />
          ))}
        </div>
        <div className="h-10 w-px bg-border" aria-hidden />
        <div className={rowClass}>
          {LOWER_LEFT.map((code) => (
            <Tooth
              key={code}
              code={code}
              selected={selectedSet.has(code)}
              readOnly={readOnly}
              onToggle={toggle}
            />
          ))}
        </div>
      </div>

      {/* Quadrant labels bottom */}
      <div className="mt-1 grid grid-cols-2 gap-2 text-[10px] font-medium text-muted-foreground">
        <div className="flex items-center justify-between px-1">
          <span>Lower Right</span>
          {!readOnly && (
            <button
              type="button"
              onClick={() => selectAll(LOWER_RIGHT)}
              className="text-[10px] text-primary hover:underline"
            >
              + all
            </button>
          )}
        </div>
        <div className="flex items-center justify-between px-1">
          {!readOnly && (
            <button
              type="button"
              onClick={() => selectAll(LOWER_LEFT)}
              className="text-[10px] text-primary hover:underline"
            >
              + all
            </button>
          )}
          <span className="ml-auto">Lower Left</span>
        </div>
      </div>

      {/* Selected list */}
      {value.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1 border-t pt-2">
          {value.map((code) => (
            <Badge key={code} variant="outline" className="text-[10px]">
              {toothLabel(code)}
            </Badge>
          ))}
        </div>
      )}

      {showLegend && (
        <p className="mt-2 text-[10px] leading-snug text-muted-foreground">
          Click a tooth to select. Numbers follow FDI notation — 1x upper right, 2x upper
          left, 3x lower left, 4x lower right.
        </p>
      )}
    </div>
  );
}
