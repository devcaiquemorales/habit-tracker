"use client";

import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

import { Button } from "@/presentation/components/ui/button";
import { useI18n } from "@/presentation/lib/i18n/i18n-provider";
import { triggerInteractionFeedback } from "@/presentation/lib/interaction-feedback";

interface HabitDetailHeaderProps {
  habitName: string;
  onEdit: () => void;
  onDelete: () => void;
}

export function HabitDetailHeader({
  habitName,
  onEdit,
  onDelete,
}: HabitDetailHeaderProps) {
  const { t } = useI18n();
  return (
    <header className="sticky top-0 z-20 -mx-4 bg-background/85 pt-[calc(0.75rem+env(safe-area-inset-top,0px))] pr-[calc(1rem+env(safe-area-inset-right,0px))] pb-3 pl-[calc(1rem+env(safe-area-inset-left,0px))] backdrop-blur-md supports-backdrop-filter:bg-background/70 md:-mx-6 md:pr-[calc(1.5rem+env(safe-area-inset-right,0px))] md:pl-[calc(1.5rem+env(safe-area-inset-left,0px))] lg:static lg:-mx-8 lg:bg-transparent lg:pr-[calc(2rem+env(safe-area-inset-right,0px))] lg:pl-[calc(2rem+env(safe-area-inset-left,0px))] lg:backdrop-blur-none lg:supports-backdrop-filter:bg-transparent tablet:-mx-6 tablet:pr-[calc(1.5rem+env(safe-area-inset-right,0px))] tablet:pl-[calc(1.5rem+env(safe-area-inset-left,0px))]">
      <div className="mx-auto grid max-w-3xl grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2 lg:flex lg:max-w-5xl lg:gap-3 xl:max-w-6xl">
        <Link
          href="/"
          prefetch
          scroll={false}
          onClick={() => triggerInteractionFeedback()}
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:translate-y-px md:size-8"
          aria-label={t("habitDetail.backAria")}
          title={t("habitDetail.backAria")}
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
        </Link>
        <h1 className="min-w-0 truncate text-center text-lg leading-snug font-semibold tracking-tight text-foreground lg:text-left lg:text-2xl">
          {habitName}
        </h1>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-11 shrink-0 rounded-full text-foreground/80 md:size-8 lg:ml-auto lg:h-9 lg:w-auto lg:px-3"
          aria-label={t("habitDetail.editHabitAria")}
          title={t("habitDetail.editHabitAria")}
          onClick={() => {
            triggerInteractionFeedback({ haptic: false });
            onEdit();
          }}
        >
          <Pencil className="h-5 w-5" aria-hidden />
          <span className="hidden lg:inline">
            {t("habitDetail.editHabitAria")}
          </span>
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="hidden h-9 shrink-0 rounded-full px-3 text-destructive hover:bg-destructive/10 hover:text-destructive lg:inline-flex"
          onClick={onDelete}
        >
          <Trash2 className="h-5 w-5" aria-hidden />
          {t("habitDetail.deleteHabit")}
        </Button>
      </div>
    </header>
  );
}
