import type { Metadata } from 'next'
import Band from '@/components/Band'
import { Lead, Wrap } from '@/components/ui'
import { sermons } from '../data'

export const metadata: Metadata = { title: 'Sermons' }

export default function SermonsPage() {
  return (
    <>
      <Band title="Sermons" />
      <Wrap>
        <Lead>Catch up on recent messages from our Sunday services.</Lead>
        {sermons.map((s) => (
          <div key={s.title} className="border-b border-line py-[18px]">
            <h3 className="text-[1.2rem] font-bold">{s.title}</h3>
            <p className="text-mut">{s.date} · {s.passage}</p>
            <p className="text-mut">{s.speaker}</p>
            {s.series && (
              <span className="mt-1.5 inline-block border border-line bg-surf px-2 py-0.5 text-[.8rem] uppercase tracking-[.1em]">
                {s.series}
              </span>
            )}
            {s.url && (
              <p><a href={s.url} className="font-semibold text-brand">Watch or listen</a></p>
            )}
          </div>
        ))}
      </Wrap>
    </>
  )
}
