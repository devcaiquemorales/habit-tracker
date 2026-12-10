"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type KeyboardEvent, useState } from "react";

import { useRouteTransitionFeedback } from "@/app/route-transition-shell";
import type { ColorVariant } from "@/domain/types/habit";
import type { HeatmapData } from "@/domain/types/heatmap";
import type { Schedule } from "@/domain/types/schedule";
import { HabitHeatmap } from "@/presentation/components/habit-heatmap";
import { COLOR_VARIANTS } from "@/presentation/components/habit-heatmap/color-variants";
import { useDashboardMutations } from "@/presentation/hooks/use-dashboard-mutations";
import { useHorizontalPanNavigationSuppression } from "@/presentation/hooks/use-horizontal-pan-navigation-suppression";
import { useLongPress } from "@/presentation/hooks/use-long-press";
import { formatActionError } from "@/presentation/lib/action-error";
import { useDashboard } from "@/presentation/lib/dashboard-context";
import { formatScheduleLabel } from "@/presentation/lib/i18n/format-schedule";
import { useI18n } from "@/presentation/lib/i18n/i18n-provider";
import { triggerInteractionFeedback } from "@/presentation/lib/interaction-feedback";
import { cn } from "@/presentation/lib/utils";

import { HabitCardHeader } from "./habit-card-header";
import { TodayConfirmSheet } from "./today-confirm-sheet";

interface HabitCardProps {
  habitId: string;
  name: string;
  schedule: Schedule;
  streak?: number;
  colorVariant?: ColorVariant;
  data: HeatmapData;
  completedKeys?: string[];
}

export function HabitCard({
  habitId,
  name,
  schedule,
  streak,
  colorVariant = "green",
  data,
  completedKeys = [],
}: HabitCardProps) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const beginRouteTransitionFeedback = useRouteTransitionFeedback();
  const { panPointerProps, shouldSuppressNavigation } =
    useHorizontalPanNavigationSuppression();

  const { todayKey } = useDashboard();
  const { markDay, unmarkDay } = useDashboardMutations();
  const [markError, setMarkError] = useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);

  const canConfirmToday = !habitId.startsWith("temp-") && Boolean(todayKey);
  const isTodayLogged = canConfirmToday && completedKeys.includes(todayKey);

  const longPressProps = useLongPress(() => {
    if (!canConfirmToday) return;
    triggerInteractionFeedback();
    setConfirmOpen(true);
  });

  const confirmToday = async () => {
    setConfirmOpen(false);
    setMarkError(null);
    const result = await (completedKeys.includes(todayKey)
      ? unmarkDay(habitId, todayKey)
      : markDay(habitId, todayKey));
    setMarkError(formatActionError(result, t));
  };

  const href = `/habits/${habitId}`;

  const { indicatorClass, doneClass } = COLOR_VARIANTS[colorVariant];

  const openDetail = () => {
    beginRouteTransitionFeedback();
    triggerInteractionFeedback();
    router.push(href, { scroll: true });
  };

  const onHeatmapRegionClick = () => {
    if (shouldSuppressNavigation()) return;
    openDetail();
  };

  const onHeatmapRegionKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    if (shouldSuppressNavigation()) return;
    openDetail();
  };

  return (
    <>
      <div
        {...panPointerProps}
        {...longPressProps}
        className={cn(
          "group flex w-full flex-col gap-4 rounded-[1.25rem] bg-sidebar p-4 transition-[background-color,transform] duration-150 select-none [-webkit-touch-callout:none] hover:bg-sidebar-accent motion-reduce:transition-colors",
          "data-holding:scale-[0.98] data-holding:duration-[450ms] motion-reduce:data-holding:scale-100",
        )}
      >
        <div className="relative">
          <Link
            href={href}
            prefetch
            scroll
            onClick={(e) => {
              if (shouldSuppressNavigation()) {
                e.preventDefault();
                return;
              }
              beginRouteTransitionFeedback();
              triggerInteractionFeedback();
            }}
            className="flex min-h-11 touch-manipulation flex-col justify-center gap-0.5 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <HabitCardHeader
              name={name}
              indicatorClass={indicatorClass}
              streak={streak}
              schedule={schedule}
              completedKeys={completedKeys}
              reserveActionSpace={canConfirmToday}
            />
            <p className="pl-4 text-[13px] text-muted-foreground">
              {formatScheduleLabel(schedule, locale)}
            </p>
          </Link>
          {canConfirmToday ? (
            <button
              type="button"
              aria-label={
                isTodayLogged
                  ? t("habitCard.confirmRemoveToday")
                  : t("habitCard.confirmMarkToday")
              }
              title={
                isTodayLogged
                  ? t("habitCard.confirmRemoveToday")
                  : t("habitCard.confirmMarkToday")
              }
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (shouldSuppressNavigation()) return;
                triggerInteractionFeedback();
                setConfirmOpen(true);
              }}
              className={cn(
                // Not clickable while hidden, so a touchscreen tap cannot hit an invisible button.
                "absolute top-0 right-6 hidden size-8 items-center justify-center rounded-full transition-[opacity,background-color,color] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:pointer-events-none md:flex md:opacity-0 md:group-focus-within:pointer-events-auto md:group-focus-within:opacity-100 md:group-hover:pointer-events-auto md:group-hover:opacity-100",
                isTodayLogged
                  ? `${doneClass} text-white`
                  : "bg-foreground/10 text-muted-foreground hover:bg-foreground/15 hover:text-foreground",
              )}
            >
              <Check className="size-4" aria-hidden />
            </button>
          ) : null}
        </div>
        <div
          role="link"
          tabIndex={0}
          aria-label={t("habitCard.openHabit", { name })}
          className="cursor-pointer touch-manipulation rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          onClick={onHeatmapRegionClick}
          onKeyDown={onHeatmapRegionKeyDown}
        >
          <HabitHeatmap
            data={data}
            schedule={schedule}
            colorVariant={colorVariant}
          />
        </div>
        {markError ? (
          <p className="text-sm text-destructive" role="alert">
            {markError}
          </p>
        ) : null}
      </div>
      {/* Outside the card: portal events bubble through React and would start a press. */}
      <TodayConfirmSheet
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        name={name}
        indicatorClass={indicatorClass}
        doneClass={doneClass}
        schedule={schedule}
        completedKeys={completedKeys}
        todayKey={todayKey}
        onConfirm={() => void confirmToday()}
      />
    </>
  );
}
