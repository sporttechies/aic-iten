import { Baby, Church, HandHeart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import EventRow from "@/components/EventRow";
import { fallbackIcon, ministryIcons } from "@/components/icons";
import { Card, CardGrid, GoLink, H2, Lead, Quote, Wrap } from "@/components/ui";
import { events, ministries, sermons } from "./data";

const btn =
  "inline-block rounded-md border-2 px-[30px] py-3.5 text-[1.25rem] font-normal text-white hover:brightness-110 sm:text-2xl";

const times = [
  { label: "Sunday worship", value: "9:00 AM", icon: Church },
  { label: "Sunday school", value: "8:00 AM", icon: Baby },
  { label: "Midweek prayer", value: "Wednesday, 5:30 PM", icon: HandHeart },
];

export default function HomePage() {
  const latest = sermons[0];
  return (
    <>
      <div className="relative isolate flex min-h-[calc(100svh-88px)] items-center justify-center overflow-hidden bg-[#0b2f3d] px-5 py-[60px] text-center text-white">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#06161e]/35 to-[#06161e]/70" />
        <div className="drop-shadow-[0_2px_10px_rgba(0,0,0,.55)]">
          <p className="text-[clamp(1.4rem,3.4vw,2.4rem)] font-light tracking-[.3em]">
            WELCOME TO
          </p>
          <h1 className="mb-[.35em] mt-[.15em] text-[clamp(2.4rem,8vw,6rem)] font-bold leading-[1.05] tracking-[.07em]">
            AFRICA INLAND CHURCH
          </h1>
          <p className="text-[clamp(1.1rem,2.6vw,2rem)] font-light uppercase leading-[1.7] tracking-[.1em]">
            Fellowship Iten
            <br />
            Worship with us Sundays at 9:00 AM
          </p>
          <div className="mt-[34px] flex flex-wrap justify-center gap-4">
            <Link href="/visit" className={`${btn} border-brand bg-brand`}>
              Visit Us
            </Link>
            <Link
              href="/about"
              className={`${btn} border-white bg-transparent`}
            >
              About Us
            </Link>
          </div>
        </div>
      </div>

      <div className="grid border-b border-line bg-surf sm:grid-cols-3">
        {times.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1 border-b border-line px-5 py-7 text-center last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
          >
            <Icon size={30} className="text-brand" aria-hidden="true" />
            <b className="block text-[1.4rem]">{label}</b>
            <span className="text-mut">{value}</span>
          </div>
        ))}
      </div>

      <Wrap>
        <H2 first>A church family for everyone</H2>
        <Lead>
          Whether you are new to Iten, exploring faith, or looking for a church
          home, there is a seat for you. We gather to worship God, learn from
          His Word and care for one another.
        </Lead>
        <Quote>
          “Let us not neglect meeting together, as some are in the habit of
          doing, but encourage one another.” (Hebrews 10:25)
        </Quote>

        <H2>Latest sermon</H2>
        <div className="rounded-lg border border-line bg-surf p-5">
          <h3 className="text-[1.2rem] font-bold">{latest.title}</h3>
          <p className="mb-2 text-mut">
            {latest.date} · {latest.passage} · {latest.speaker}
          </p>
          <GoLink href="/sermons">More sermons</GoLink>
        </div>

        <H2>Coming up</H2>
        {events.slice(0, 3).map((e) => (
          <EventRow key={e.title} e={e} />
        ))}
        <p className="mt-3">
          <GoLink href="/events">See all events</GoLink>
        </p>

        <H2>Get involved</H2>
        <CardGrid>
          {ministries.slice(0, 3).map((m) => (
            <Card
              key={m.name}
              title={m.name}
              icon={ministryIcons[m.name] ?? fallbackIcon}
            >
              {m.blurb}
            </Card>
          ))}
        </CardGrid>
      </Wrap>

      <div className="relative isolate overflow-hidden bg-nav px-6 py-16 text-center text-white">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-nav/85" />
        <h2 className="text-[clamp(1.6rem,4vw,2.6rem)] font-bold tracking-[.08em]">
          Join us this Sunday
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-xl font-light">
          Worship starts at 9:00 AM. Come as you are, you are welcome.
        </p>
        <Link href="/visit" className={`${btn} mt-6 border-brand bg-brand`}>
          Plan your visit
        </Link>
      </div>
    </>
  );
}
