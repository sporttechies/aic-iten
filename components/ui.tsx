import Link from "next/link";
import { ArrowRight, Check, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function Wrap({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[900px] px-[22px] pb-[70px] pt-11">
      {children}
    </div>
  );
}

export function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
      <Icon size={20} aria-hidden="true" />
    </span>
  );
}

export function H2({
  children,
  first,
}: {
  children: ReactNode;
  first?: boolean;
}) {
  return (
    <h2
      className={`mb-3 text-[1.7rem] font-bold tracking-[.06em] ${first ? "mt-0" : "mt-12"}`}
    >
      {children}
    </h2>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="text-xl font-light text-mut">{children}</p>;
}

export function Quote({ children }: { children: ReactNode }) {
  return (
    <p className="my-6 border-l-4 border-brand bg-surf py-3 pl-4 pr-3 italic text-mut">
      {children}
    </p>
  );
}

export function CardGrid({ children }: { children: ReactNode }) {
  return (
    <div className="my-[18px] grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
      {children}
    </div>
  );
}

export function Card({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-line border-t-4 border-t-brand bg-surf p-[18px] transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {icon && (
        <div className="mb-3">
          <IconBadge icon={icon} />
        </div>
      )}
      <h3 className="mb-1.5 text-[1.15rem] font-bold">{title}</h3>
      <p className="text-base text-mut">{children}</p>
    </div>
  );
}

export type Row = [string, string, LucideIcon?];

export function InfoList({ rows }: { rows: Row[] }) {
  return (
    <div className="my-[22px] border-l-[6px] border-brand bg-surf">
      {rows.map(([k, v, Icon]) => (
        <div
          key={k + v}
          className="flex items-center justify-between gap-3.5 border-b border-line px-[18px] py-[13px] last:border-b-0"
        >
          <b className="flex items-center gap-2.5">
            {Icon && (
              <Icon
                size={18}
                className="shrink-0 text-brand"
                aria-hidden="true"
              />
            )}
            {k}
          </b>
          <span className="text-right">{v}</span>
        </div>
      ))}
    </div>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1">
      {items.map((i) => (
        <li key={i} className="flex gap-3 py-1">
          <Check
            size={20}
            className="mt-1 shrink-0 text-brand"
            aria-hidden="true"
          />
          {i}
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="my-4 space-y-3">
      {items.map((it, i) => (
        <li key={i} className="flex gap-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white">
            {i + 1}
          </span>
          <span className="pt-1">{it}</span>
        </li>
      ))}
    </ol>
  );
}

export function GoLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"
    >
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}
