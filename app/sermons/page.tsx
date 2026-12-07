import type { Metadata } from "next";
import Band from "@/components/Band";
import { Lead, Wrap } from "@/components/ui";
import { sermons } from "../data";

export const metadata: Metadata = { title: "Sermons" };

export default function SermonsPage() {
  return (
    <>
      <Band title="Sermons" />
      <Wrap>
        <Lead>Catch up on recent messages from our Sunday services.</Lead>
        <div className="mt-6 space-y-4">
          {sermons.map((s) => (
            <div
              key={s.title}
              className="rounded-lg border border-line bg-surf p-5"
            >
              <h3 className="text-[1.2rem] font-bold">{s.title}</h3>
              <p className="mt-1 text-mut">
                {s.date} · {s.passage} · {s.speaker}
              </p>
              {s.series && (
                <span className="mt-2 inline-block rounded border border-line bg-bg px-2 py-0.5 text-[.8rem] uppercase tracking-[.1em]">
                  {s.series}
                </span>
              )}
              {s.url && (
                <p className="mt-3">
                  <a
                    href={s.url}
                    className="inline-block rounded-md bg-brand px-4 py-2 font-semibold text-white hover:brightness-110"
                  >
                    Watch or listen
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
      </Wrap>
    </>
  );
}
