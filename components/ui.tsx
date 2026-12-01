import Link from 'next/link'
import type { ReactNode } from 'react'

export function Wrap({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-[900px] px-[22px] pb-[70px] pt-11">{children}</div>
}

export function H2({ children, first }: { children: ReactNode; first?: boolean }) {
  return (
    <h2 className={`mb-1.5 text-[1.7rem] font-bold tracking-[.06em] ${first ? 'mt-0' : 'mt-[1.4em]'}`}>
      {children}
    </h2>
  )
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="text-xl font-light text-mut">{children}</p>
}

export function Quote({ children }: { children: ReactNode }) {
  return <p className="my-6 border-l-4 border-brand py-1.5 pl-4 italic text-mut">{children}</p>
}

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="my-[18px] grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">{children}</div>
}

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border border-line border-t-4 border-t-brand bg-surf p-[18px]">
      <h3 className="mb-1.5 text-[1.15rem] font-bold">{title}</h3>
      <p className="text-base text-mut">{children}</p>
    </div>
  )
}

export function InfoList({ rows }: { rows: [string, string][] }) {
  return (
    <div className="my-[22px] border-l-[6px] border-brand bg-surf">
      {rows.map(([k, v]) => (
        <div key={k + v} className="flex justify-between gap-3.5 border-b border-line px-[18px] py-[13px] last:border-b-0">
          <b>{k}</b>
          <span className="text-right">{v}</span>
        </div>
      ))}
    </div>
  )
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-[22px]">
      {items.map((i) => <li key={i} className="py-1">{i}</li>)}
    </ul>
  )
}

export function GoLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="font-semibold text-brand">{children}</Link>
}
