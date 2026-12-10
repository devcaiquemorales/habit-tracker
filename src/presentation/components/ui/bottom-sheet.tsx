"use client";

import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { type ReactNode, type RefObject, useRef } from "react";

import { DialogPortal } from "@/presentation/components/ui/dialog";
import { useSheetDrag } from "@/presentation/hooks/use-sheet-drag";
import { useI18n } from "@/presentation/lib/i18n/i18n-provider";
import { cn } from "@/presentation/lib/utils";

/** Mounted only while open, so its refs exist when the drag listeners attach. */
function BottomSheetSurface({
  overlayRef,
  onDismiss,
  children,
}: {
  overlayRef: RefObject<HTMLDivElement | null>;
  onDismiss: () => void;
  children: ReactNode;
}) {
  const { t } = useI18n();
  const surfaceRef = useRef<HTMLDivElement>(null);
  useSheetDrag({ surfaceRef, overlayRef, onDismiss });

  return (
    <div
      ref={surfaceRef}
      className="relative flex h-full min-h-0 flex-col rounded-t-3xl md:h-auto md:max-h-[85dvh] md:rounded-3xl bg-popover text-sm text-popover-foreground ring-1 ring-foreground/10 will-change-transform data-settling:transition-transform data-settling:duration-[260ms] data-settling:ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none **:data-[slot=input]:rounded-xl"
    >
      <div
        aria-hidden
        className="flex shrink-0 cursor-grab touch-none justify-center pt-3 pb-3 select-none md:hidden active:cursor-grabbing"
      >
        <span className="h-1 w-9 rounded-full bg-muted-foreground/40" />
      </div>
      <DialogPrimitive.Close
        aria-label={t("common.close")}
        className="absolute top-3 right-3 z-10 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring max-md:hidden"
      >
        <X className="size-4" />
      </DialogPrimitive.Close>
      {/* Spacing above the header, since the handle is hidden on desktop. */}
      <div aria-hidden className="hidden shrink-0 md:block md:h-5" />
      {children}
    </div>
  );
}

export function BottomSheetContent({
  onDismiss,
  compact = false,
  children,
}: {
  onDismiss: () => void;
  /** Fits its content instead of taking 70% of the screen. */
  compact?: boolean;
  children: ReactNode;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);

  return (
    <DialogPortal>
      <DialogPrimitive.Overlay
        ref={overlayRef}
        className="fixed inset-0 z-[100] bg-black/50 duration-[260ms] supports-backdrop-filter:backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
      />
      <DialogPrimitive.Content
        // Focusing the first field would raise the keyboard over the sheet.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus({ preventScroll: true });
        }}
        className={cn(
          "fixed inset-x-0 bottom-0 z-[101] w-full outline-none data-open:animate-in data-open:duration-[420ms] data-open:ease-[cubic-bezier(0.32,0.72,0,1)] data-open:slide-in-from-bottom data-closed:animate-out data-closed:duration-[260ms] data-closed:ease-[cubic-bezier(0.32,0.72,0,1)] data-closed:slide-out-to-bottom motion-reduce:animate-none",
          "md:top-1/2 md:left-1/2 md:h-auto md:max-h-[85dvh] md:w-[calc(100%-2rem)] md:max-w-lg md:inset-x-auto md:bottom-auto md:-translate-x-1/2 md:-translate-y-1/2 md:data-open:slide-in-from-bottom-0 md:data-open:zoom-in-95 md:data-open:duration-150 md:data-closed:slide-out-to-bottom-0 md:data-closed:zoom-out-95 md:data-closed:duration-100",
          compact ? "max-h-[70dvh]" : "h-[70dvh]",
        )}
      >
        <BottomSheetSurface overlayRef={overlayRef} onDismiss={onDismiss}>
          {children}
        </BottomSheetSurface>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}
