import * as React from "react";
import { cn } from "@/lib/utils";

export function SlideTitle({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-4xl", className)}>
      {eyebrow && (
        <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {lead && (
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {lead}
        </p>
      )}
    </div>
  );
}

export function StatCard({
  value,
  label,
  source,
}: {
  value: string;
  label: string;
  source?: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-lg border border-border bg-card p-5">
      <p className="font-serif text-3xl leading-none text-foreground sm:text-4xl">
        {value}
      </p>
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        {source && (
          <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {source}
          </p>
        )}
      </div>
    </div>
  );
}

export function Section({
  title,
  children,
  className,
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {title && (
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

export function Bullet({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "good" | "bad";
}) {
  return (
    <li className="flex gap-3 text-[15px] leading-relaxed text-foreground">
      <span
        className={cn(
          "mt-2 size-1.5 shrink-0 rounded-full",
          tone === "default" && "bg-foreground/40",
          tone === "good" && "bg-emerald-600",
          tone === "bad" && "bg-primary",
        )}
        aria-hidden
      />
      <span>{children}</span>
    </li>
  );
}

export function SourceLine({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
      {children}
    </p>
  );
}
