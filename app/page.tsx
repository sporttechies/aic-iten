import Link from 'next/link'
import EventRow from '@/components/EventRow'
import { Card, CardGrid, GoLink, H2, Lead, Quote, Wrap } from '@/components/ui'
import { events, sermons, ministries } from './data'

const btn = 'border-2 px-[34px] py-3.5 text-[1.25rem] font-normal text-white hover:brightness-110 sm:text-2xl'

export default function HomePage() {
  const latest = sermons[0]
  return (
    <>
      <div className="flex min-h-[calc(100svh-88px)] items-center justify-center bg-[#0b2f3d] bg-hero px-5 py-[60px] text-center text-white">
        <div>
          <p className="text-[clamp(1.4rem,3.4vw,2.4rem)] font-light tracking-[.3em]">WELCOME TO</p>
          <h1 className="mb-[.35em] mt-[.15em] text-[clamp(2.4rem,8vw,6rem)] font-bold leading-[1.05] tracking-[.07em]">
            AFRICA INLAND CHURCH
          </h1>
          <p className="text-[clamp(1.1rem,2.6vw,2rem)] font-light uppercase leading-[1.7] tracking-[.1em]">
            Fellowship Iten
            <br />
            Worship with us Sundays at 9:00 AM
          </p>
          <div className="mt-[34px] flex flex-wrap justify-center gap-4">
            <Link href="/visit" className={`${btn} border-brand bg-brand`}>Visit Us</Link>
            <Link href="/about" className={`${btn} border-white bg-transparent`}>About Us</Link>
          </div>
        </div>
      </div>

      <div className="grid border-b border-line bg-surf sm:grid-cols-3">
        {[['Sunday worship', '9:00 AM'], ['Sunday school', '8:00 AM'], ['Midweek prayer', 'Wednesday, 5:30 PM']].map(([k, v]) => (
          <div key={k} className="border-b border-line px-5 py-7 text-center last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
            <b className="block text-[1.6rem] text-brand">{k}</b>
            {v}
          </div>
        ))}
      </div>

      <Wrap>
        <H2 first>A church family for everyone</H2>
        <Lead>
          Whether you are new to Iten, exploring faith, or looking for a church home, there is a seat for you.
          We gather to worship God, learn from His Word and care for one another.
        </Lead>
        <Quote>“Let us not neglect meeting together, as some are in the habit of doing, but encourage one another.” (Hebrews 10:25)</Quote>

        <H2>Latest sermon</H2>
        <div className="border-b border-line py-[18px]">
          <h3 className="text-[1.2rem] font-bold">{latest.title}</h3>
          <p className="text-mut">{latest.date} · {latest.passage} · {latest.speaker}</p>
          <p><GoLink href="/sermons">More sermons</GoLink></p>
        </div>

        <H2>Coming up</H2>
        {events.slice(0, 3).map((e) => <EventRow key={e.title} e={e} />)}
        <p className="mt-3"><GoLink href="/events">See all events</GoLink></p>

        <H2>Get involved</H2>
        <CardGrid>
          {ministries.slice(0, 3).map((m) => <Card key={m.name} title={m.name}>{m.blurb}</Card>)}
        </CardGrid>
      </Wrap>
    </>
  )
}
