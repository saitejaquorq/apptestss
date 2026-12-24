/**
 * The component vocabulary generated screens are written against: shadcn/ui's components,
 * on the theme tokens in `src/theme.css`.
 *
 * Deliberately quiet. The personality of a prototype comes from the design
 * direction and the brand tokens the user chose, not from this file -- if the
 * kit had a strong look of its own, every direction would arrive wearing it and
 * the choice between them would be cosmetic.
 *
 * Every colour and corner is a token class (`bg-primary`, `border-input`), so a new theme
 * repaints the kit without a change to a component or a screen. A class the caller passes
 * wins over the component's own. Select, Checkbox and Switch are the browser's controls.
 */
import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "./utils";

type Div = React.HTMLAttributes<HTMLDivElement>;

// `primary`, `secondary` and `danger` are the names the screens were written with;
// `default`, `outline`, `destructive` and `link` are shadcn's own.
const BUTTON_VARIANTS = {
  primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
  default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
  secondary: "border border-input bg-card text-card-foreground hover:bg-accent",
  outline: "border border-input bg-card text-card-foreground hover:bg-accent",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  link: "text-primary underline-offset-4 hover:underline",
  danger: "bg-destructive text-white shadow-sm hover:bg-destructive/90",
  destructive: "bg-destructive text-white shadow-sm hover:bg-destructive/90",
};

const BUTTON_SIZES = {
  sm: "h-8 px-3 text-sm",
  md: "h-9 px-4 text-sm",
  default: "h-9 px-4 text-sm",
  lg: "h-11 px-6 text-base",
  icon: "h-9 w-9",
};

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring " +
    "focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
    "disabled:pointer-events-none disabled:opacity-50",
  { variants: { variant: BUTTON_VARIANTS, size: BUTTON_SIZES } }
);

/** `value` when the component has that variant, else `fallback`: a screen can name any string. */
function known<T extends object>(options: T, value: string, fallback: keyof T): keyof T {
  return Object.hasOwn(options, value) ? (value as keyof T) : fallback;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: string; size?: string }) {
  const classes = buttonVariants({
    variant: known(BUTTON_VARIANTS, variant, "primary"),
    size: known(BUTTON_SIZES, size, "md"),
  });
  return <button {...props} className={cn(classes, className)} />;
}

export function Card({ className, ...props }: Div) {
  return (
    <div
      {...props}
      className={cn(
        "rounded-lg border border-border bg-card text-card-foreground shadow-sm",
        className
      )}
    />
  );
}

export function CardHeader({ className, ...props }: Div) {
  return <div {...props} className={cn("flex flex-col gap-1 p-5 pb-3", className)} />;
}

export function CardTitle({ className, ...props }: Div) {
  return (
    <h3
      {...props}
      className={cn("font-heading text-base font-semibold tracking-tight", className)}
    />
  );
}

export function CardDescription({ className, ...props }: Div) {
  return <p {...props} className={cn("text-sm text-muted-foreground", className)} />;
}

export function CardContent({ className, ...props }: Div) {
  return <div {...props} className={cn("p-5 pt-0", className)} />;
}

export function CardFooter({ className, ...props }: Div) {
  return (
    <div
      {...props}
      className={cn("flex items-center gap-2 border-t border-border p-5", className)}
    />
  );
}

const FIELD =
  "w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm " +
  "placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none " +
  "focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(FIELD, "h-9", className)} />;
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(FIELD, "min-h-[80px]", className)} />;
}

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label {...props} className={cn("text-sm font-medium", className)} />;
}

export function Select({
  options = [],
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  options?: Array<{ value: string; label: string }>;
}) {
  return (
    <select
      {...props}
      className={cn(
        FIELD,
        "h-9 [&_option]:bg-popover [&_option]:text-popover-foreground",
        className
      )}
    >
      {children ??
        options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
    </select>
  );
}

export function Checkbox({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      type="checkbox"
      className={cn("h-4 w-4 rounded border-input accent-primary", className)}
    />
  );
}

export function Switch({
  checked,
  onChange,
  className,
}: {
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  className?: string;
}) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center", className)}>
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={cn(
          "relative h-5 w-9 rounded-full bg-input transition-colors peer-checked:bg-primary",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-ring",
          "peer-checked:[&>span]:translate-x-4"
        )}
        aria-hidden
      >
        <span className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform" />
      </span>
    </label>
  );
}

// shadcn has no token for a success or a warning, so those two keep fixed colours.
const BADGE_VARIANTS = {
  default: "bg-secondary text-secondary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  outline: "border border-border text-foreground",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
  destructive: "bg-destructive text-white",
  accent: "bg-[var(--brand-accent)] text-white",
};

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
  { variants: { variant: BADGE_VARIANTS } }
);

export function Badge({
  variant = "default",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: string }) {
  const classes = badgeVariants({ variant: known(BADGE_VARIANTS, variant, "default") });
  return <span {...props} className={cn(classes, className)} />;
}

export function Table({ className, ...props }: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto">
      <table {...props} className={cn("w-full border-collapse text-sm", className)} />
    </div>
  );
}

export function THead({ className, ...props }: Div) {
  return <thead {...props} className={cn("border-b border-border", className)} />;
}

export function TBody({ className, ...props }: Div) {
  return <tbody {...props} className={cn("divide-y divide-border", className)} />;
}

export function TR({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return <tr {...props} className={cn("transition-colors hover:bg-muted/50", className)} />;
}

export function TH({ className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      {...props}
      className={cn(
        "px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground",
        className
      )}
    />
  );
}

export function TD({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td {...props} className={cn("px-3 py-2.5", className)} />;
}

export function Avatar({
  name = "",
  src,
  className,
}: {
  name?: string;
  src?: string;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  return (
    <span
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full",
        "bg-muted text-xs font-medium text-muted-foreground",
        className
      )}
    >
      {src ? <img src={src} alt={name} className="h-full w-full object-cover" /> : initials}
    </span>
  );
}

export function Separator({ className }: { className?: string }) {
  return <hr className={cn("border-border", className)} />;
}

export function Tabs({
  tabs = [],
  active,
  onChange,
  className,
}: {
  tabs?: Array<{ key: string; label: string }>;
  active?: string;
  onChange?: (key: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-1 border-b border-border", className)}>
      {tabs.map((tab) => {
        const selected = tab.key === active;
        return (
          <button
            key={tab.key}
            onClick={() => onChange?.(tab.key)}
            className={cn(
              "-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors",
              selected
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function Stat({
  label,
  value,
  hint,
  className,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card p-4 text-card-foreground",
        className
      )}
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 font-heading text-2xl font-semibold">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function Empty({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-lg",
        "border border-dashed border-input px-6 py-12 text-center",
        className
      )}
    >
      <p className="text-sm font-medium">{title}</p>
      {description ? <p className="max-w-sm text-sm text-muted-foreground">{description}</p> : null}
      {action}
    </div>
  );
}
