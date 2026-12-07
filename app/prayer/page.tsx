import type { Metadata } from "next";
import Band from "@/components/Band";
import PrayerForm from "@/components/PrayerForm";
import { Lead, Quote, Wrap } from "@/components/ui";

export const metadata: Metadata = { title: "Prayer requests" };

export default function PrayerPage() {
  return (
    <>
      <Band title="Prayer requests" />
      <Wrap>
        <Lead>Share a need. Our prayer team will lift it up.</Lead>
        <Quote>
          “Do not be anxious about anything, but in every situation, by prayer
          and petition, present your requests to God.” (Philippians 4:6)
        </Quote>
        <PrayerForm />
      </Wrap>
    </>
  );
}
