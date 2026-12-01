import type { Metadata } from 'next'
import Band from '@/components/Band'
import { H2, InfoList, Lead, Wrap } from '@/components/ui'
import { faqs } from '../data'

export const metadata: Metadata = { title: 'Visit us' }

export default function VisitPage() {
  return (
    <>
      <Band title="Visit us" />
      <Wrap>
        <Lead>We would love to meet you. You are welcome just as you are.</Lead>
        <div className="grid gap-7 md:grid-cols-2">
          <div>
            <H2 first>Service times</H2>
            <InfoList rows={[['Sunday school', '8:00 AM'], ['Sunday worship', '9:00 AM'], ['Midweek prayer', 'Wed, 5:30 PM']]} />
          </div>
          <div>
            <H2 first>Contact</H2>
            <InfoList rows={[['Address', 'Iten, Elgeyo Marakwet'], ['Phone', '+254 700 000 000'], ['Email', 'info@example.org']]} />
          </div>
        </div>

        <H2>Find us</H2>
        <iframe
          title="Map of Iten, Elgeyo Marakwet County"
          loading="lazy"
          src="https://www.google.com/maps?q=Iten,+Kenya&output=embed"
          className="my-[18px] h-[340px] w-full border border-line"
        />
        <p>Replace the map search with the church’s exact location or Google Maps share link.</p>

        <H2>Planning your first visit</H2>
        {faqs.map((f) => (
          <details key={f.q} className="border-b border-line py-3">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-2 text-mut">{f.a}</p>
          </details>
        ))}
      </Wrap>
    </>
  )
}
