"use client";

import { useState } from "react";

import { AddHabitFAB } from "@/presentation/components/add-habit-fab";
import { HabitFormDialog } from "@/presentation/components/habit-form-dialog";
import { useDashboardMutations } from "@/presentation/hooks/use-dashboard-mutations";
import { cn } from "@/presentation/lib/utils";

type CreateHabitDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hideAddButton?: boolean;
  /** Keeps the FAB on desktop, where the header's create button is missing. */
  showAddButtonOnDesktop?: boolean;
};

export function CreateHabitDialog({
  open,
  onOpenChange,
  hideAddButton,
  showAddButtonOnDesktop = false,
}: CreateHabitDialogProps) {
  const { createHabit } = useDashboardMutations();
  const [formResetKey, setFormResetKey] = useState(0);
  const [wasOpen, setWasOpen] = useState(open);

  // Reset whenever the dialog opens, however it was opened. Resetting on open
  // (not close) keeps the form intact while the exit animation plays.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setFormResetKey((k) => k + 1);
  }

  return (
    <HabitFormDialog
      mode="create"
      open={open}
      onOpenChange={onOpenChange}
      formResetKey={formResetKey}
      trigger={
        <AddHabitFAB
          className={cn(
            "transition-[transform,opacity] duration-200",
            !showAddButtonOnDesktop && "md:hidden",
            hideAddButton && "pointer-events-none scale-0 opacity-0",
          )}
        />
      }
      // The form closes itself on success and shows the message on failure.
      onSave={createHabit}
    />
  );
}
