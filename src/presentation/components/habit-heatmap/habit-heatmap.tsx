"use client";

import { toLocalDateKey } from "@/domain/types/date-key";
import type { CellColorClasses } from "@/domain/types/heatmap";
import type { HeatmapData } from "@/domain/types/heatmap";
import type { Schedule } from "@/domain/types/schedule";
import { useScrollToFarRight } from "@/presentation/hooks/use-scroll-to-far-right";
import { useI18n } from "@/presentation/lib/i18n/i18n-provider";

import { COLOR_VARIANTS, type ColorVariant } from "./color-variants";
import { HeatmapMonthBlock } from "./heatmap-month-block";

interface HabitHeatmapProps {
  data: HeatmapData;
  schedule: Schedule;
  colorVariant?: ColorVariant;
  density?: "default" | "comfortable" | "large";
  onDateSelect?: (dateKey: string) => void;
  selectedDateKey?: string | null;
}

export function HabitHeatmap({
  data,
  schedule,
  colorVariant = "green",
  density = "default",
  onDateSelect,
  selectedDateKey,
}: HabitHeatmapProps) {
  const { t, locale } = useI18n();
  const scrollRef = useScrollToFarRight<HTMLDivElement>();

  const cellSize =
    density === "large"
      ? "large"
      : density === "comfortable"
        ? "comfortable"
        : "default";
  const { months, today } = data;
  const todayHighlightKey = toLocalDateKey(today);
  const {
    doneClass,
    missedClass,
    notExpectedClass,
    emptyDayClass,
    monthPaddingClass,
  } = COLOR_VARIANTS[colorVariant];

  const cellColors: CellColorClasses = {
    done: doneClass,
    missed: missedClass,
    notExpected: notExpectedClass,
    emptyDay: emptyDayClass,
    monthPadding: monthPaddingClass,
  };

  const weekColumnGap =
    density === "large"
      ? "gap-[3px] sm:gap-1 lg:gap-[5px]"
      : "gap-[2px] lg:gap-[3px]";

  return (
    <div
      ref={scrollRef}
      className="max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden [touch-action:pan-x_pan-y] overflow-x-auto overscroll-x-contain md:pb-1.5 md:[scrollbar-width:thin]"
    >
      <div className="flex w-max flex-row items-end gap-2 sm:gap-2.5">
        {months.map((month) => (
          <HeatmapMonthBlock
            key={month.id}
            month={month}
            schedule={schedule}
            cellColors={cellColors}
            cellSize={cellSize}
            weekColumnGapClass={weekColumnGap}
            todayHighlightKey={todayHighlightKey}
            today={today}
            onDateSelect={onDateSelect}
            selectedDateKey={selectedDateKey}
            translate={t}
            locale={locale}
          />
        ))}
      </div>
    </div>
  );
}
