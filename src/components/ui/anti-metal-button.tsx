"use client";

/**
 * AntiMetalButton — client-supplied component, adapted for Xtracut:
 *  - typed for strict TypeScript
 *  - brand colours: cobalt accent strip with white dots (was lime with black dots)
 *  - `tone` replaces the `.dark` variant (this site has no dark-mode class): "onLight" = black body,
 *    "onDark" = white body, so it reads on paper/white and on black/cobalt grounds
 *  - renders an <a> when `href` is given (our CTAs are in-page links), otherwise a <button>
 *  - width follows the label instead of a fixed 144px
 * Original look and motion are unchanged: dot-wave chevrons, strip widens over the label on hover.
 */

import React from "react";
import { cn } from "@/lib/utils";

const DOTS = [
  { cx: 2, cy: 2, d: 0 },
  { cx: 5, cy: 5, d: 0.05 },
  { cx: 8, cy: 8, d: 0.1 },
  { cx: 5, cy: 11, d: 0.15 },
  { cx: 2, cy: 14, d: 0.2 },
  { cx: 6, cy: 2, d: 0.05 },
  { cx: 9, cy: 5, d: 0.1 },
  { cx: 12, cy: 8, d: 0.15 },
  { cx: 9, cy: 11, d: 0.2 },
  { cx: 6, cy: 14, d: 0.25 },
];

const DoubleChevron = ({ index, dotColor }: { index: number; dotColor: string }) => {
  const base = index * 0.12;
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true" focusable="false" className="shrink-0 overflow-visible">
      <g fill={dotColor}>
        {DOTS.map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r="1" className="bd-dot" style={{ animationDelay: `${base + p.d}s` }} />
        ))}
      </g>
    </svg>
  );
};

type Own = {
  label?: React.ReactNode;
  children?: React.ReactNode;
  /** accent strip gradient (defaults: Xtracut cobalt) */
  accentFrom?: string;
  accentTo?: string;
  dotColor?: string;
  /** ground the button sits on */
  tone?: "onLight" | "onDark";
  size?: "md" | "sm";
  className?: string;
};

type AsButton = Own & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof Own> & { href?: undefined };
type AsLink = Own & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof Own> & { href: string };
export type AntiMetalButtonProps = AsButton | AsLink;

// The dot-wave keyframes (.bd-dot) live once in src/index.css instead of an inline <style> per button.

export const AntiMetalButton = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, AntiMetalButtonProps>(
  (
    {
      className,
      children,
      label,
      accentFrom = "#3D5BFF",
      accentTo = "#1E40FF",
      dotColor = "#FFFFFF",
      tone = "onLight",
      size = "md",
      ...props
    },
    ref
  ) => {
    const content = label ?? children ?? "Book a demo";
    const sm = size === "sm";

    const classes = cn(
      "group/btn relative inline-flex shrink-0 items-center overflow-hidden rounded-xl transition-transform active:scale-[0.98]",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
      sm ? "h-10 pl-12 pr-4" : "h-11 pl-[3.25rem] pr-5",
      tone === "onLight"
        ? "bg-[linear-gradient(180deg,#1a1a1a_0%,#0a0a0a_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_4px_12px_rgba(0,0,0,0.18)]"
        : "bg-[linear-gradient(180deg,#ffffff_0%,#ededed_100%)] text-[#0a0a0a] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_12px_rgba(0,0,0,0.35)]",
      className
    );

    const inner = (
      <>
        <span className={cn("relative whitespace-nowrap font-medium tracking-tight", sm ? "text-[13px]" : "text-[14px]")}>{content}</span>
        <span
          aria-hidden="true"
          className={cn(
            "absolute bottom-1 left-1 top-1 z-10 flex items-center justify-start gap-2.5 overflow-hidden rounded-md pl-3 pr-2.5 transition-[width,gap] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:w-[calc(100%-0.5rem)] group-focus-visible/btn:w-[calc(100%-0.5rem)]",
            sm ? "w-8" : "w-9"
          )}
          style={{
            background: `linear-gradient(180deg, ${accentFrom} 0%, ${accentTo} 100%)`,
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -2px 4px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)",
          }}
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <DoubleChevron key={i} index={i} dotColor={dotColor} />
          ))}
        </span>
      </>
    );

    if (typeof props.href === "string") {
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {inner}
        </a>
      );
    }
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {inner}
      </button>
    );
  }
);

AntiMetalButton.displayName = "AntiMetalButton";

export default AntiMetalButton;
