import { ReactNode } from "react";

type Props = {
  title: string;
  description?: string;
  number: string;
  children: ReactNode;
};

export function FormSection({ title, description, number, children }: Props) {
  return (
    <section className="rounded-xl border border-hairline bg-surface-1/60 backdrop-blur-sm overflow-hidden">
      <div className="flex items-start gap-3 px-5 py-4 border-b border-hairline bg-surface-2/50">
        <span className="font-mono text-[10px] font-bold text-primary border border-primary/30 bg-primary/10 rounded px-1.5 py-0.5 mt-0.5">
          {number}
        </span>
        <div className="flex-1">
          <h3 className="font-display text-base font-semibold tracking-tight">{title}</h3>
          {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        </div>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </section>
  );
}
