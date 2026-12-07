import type { Metadata } from "next";
import Band from "@/components/Band";
import EventRow from "@/components/EventRow";
import { H2, InfoList, Wrap, type Row } from "@/components/ui";
import { events, weekly } from "../data";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <>
      <Band title="Events" />
      <Wrap>
        <H2 first>Upcoming</H2>
        {events.map((e) => (
          <EventRow key={e.title} e={e} />
        ))}

        <H2>Every week</H2>
        <InfoList
          rows={weekly.map(
            (w): Row => [`${w.day}, ${w.time}`, `${w.title} · ${w.place}`],
          )}
        />
      </Wrap>
    </>
  );
}
