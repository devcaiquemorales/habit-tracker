import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function SettingsSection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    // Desktop: label column on the left, card on the right.
    <section className="lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
      <h2 className="flex items-center gap-2 px-1 pb-2 text-sm font-medium text-muted-foreground lg:items-start lg:px-0 lg:pt-4 lg:pb-0">
        <Icon className="size-4 shrink-0 lg:mt-0.5" aria-hidden />
        {title}
      </h2>
      <div className="rounded-[1.25rem] bg-sidebar p-4">{children}</div>
    </section>
  );
}
