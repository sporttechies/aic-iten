import type { Metadata } from "next";
import Band from "@/components/Band";
import { fallbackIcon, ministryIcons } from "@/components/icons";
import {
  Bullets,
  Card,
  CardGrid,
  H2,
  InfoList,
  Lead,
  Wrap,
  type Row,
} from "@/components/ui";
import { beliefs, leaders, ministries } from "../data";

export const metadata: Metadata = { title: "Our story" };

export default function AboutPage() {
  return (
    <>
      <Band title="Our story" />
      <Wrap>
        <Lead>
          We are a family of believers in Iten, worshipping Christ together and
          serving our community.
        </Lead>

        <H2>Who we are</H2>
        <p className="mb-4">
          Africa Inland Church Fellowship Iten is part of the Africa Inland
          Church (AIC), one of the largest church denominations in Kenya. The
          AIC grew out of the work of the Africa Inland Mission and became a
          fully African-led church. Our fellowship in Iten carries that
          heritage: faithful to the Bible, committed to evangelism and rooted in
          the life of our community.
        </p>
        <p>
          Add the story of how this fellowship began, the year it started, and
          key moments in its growth.
        </p>

        <H2>Our mission</H2>
        <p>
          To know Christ, make Him known, and serve the people of Iten and
          beyond with love.
        </p>

        <H2>What we believe</H2>
        <Bullets items={beliefs} />

        <H2>Our ministries</H2>
        <CardGrid>
          {ministries.map((m) => (
            <Card
              key={m.name}
              title={m.name}
              icon={ministryIcons[m.name] ?? fallbackIcon}
            >
              {m.blurb}
            </Card>
          ))}
        </CardGrid>

        <H2>Our leaders</H2>
        <InfoList rows={leaders.map((l): Row => [l.role, l.name])} />
      </Wrap>
    </>
  );
}
