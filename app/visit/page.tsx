import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Band from "@/components/Band";
import { H2, InfoList, Lead, Wrap } from "@/components/ui";
import { faqs } from "../data";

export const metadata: Metadata = { title: "Visit us" };

export default function VisitPage() {
  return (
    <>
      <Band title="Visit us" />
      <Wrap>
        <Lead>We would love to meet you. You are welcome just as you are.</Lead>
        <div className="grid gap-7 md:grid-cols-2">
          <div>
            <H2 first>Service times</H2>
            <InfoList
              rows={[
                ["Sunday school", "8:00 AM"],
                ["Sunday worship", "9:00 AM"],
                ["Midweek prayer", "Wed, 5:30 PM"],
              ]}
            />
          </div>
          <div>
            <H2 first>Contact</H2>
            <InfoList
              rows={[
                ["Address", "Iten, Elgeyo Marakwet", MapPin],
                ["Phone", "+254 700 000 000", Phone],
                ["Email", "info@example.org", Mail],
              ]}
            />
          </div>
        </div>
        <H2>Find us</H2>
        <iframe
          title="Map of Iten, Elgeyo Marakwet County"
          loading="lazy"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.5462186897294!2d35.5077706!3d0.6691587!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1781169ce9997f55%3A0xba504f980b4ea6b8!2sIten%20A.I.C!5e0!3m2!1sen!2ske!4v1796677866344!5m2!1sen!2ske"
          className="my-[18px] h-[340px] w-full rounded-lg border border-line shadow-md"
        />
        ~~
        <H2>Planning your first visit</H2>
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-line py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown
                size={20}
                className="shrink-0 text-brand transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-2 text-mut">{f.a}</p>
          </details>
        ))}
      </Wrap>
    </>
  );
}
