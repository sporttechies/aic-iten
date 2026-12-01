import type { Metadata } from "next";
import Band from "@/components/Band";
import TillImage from "@/components/TillImage";
import {
  Bullets,
  Card,
  CardGrid,
  H2,
  Lead,
  Quote,
  Wrap,
} from "@/components/ui";

export const metadata: Metadata = { title: "Give" };

export default function GivePage() {
  return (
    <>
      <Band title="Give" />
      <Wrap>
        <Lead>
          Your giving supports worship, outreach and those in need in our
          community. Thank you for your generosity.
        </Lead>
        <Quote>
          “Each of you should give what you have decided in your heart to give,
          not reluctantly or under compulsion, for God loves a cheerful giver.”
          (2 Corinthians 9:7)
        </Quote>

        <H2>Give by M-Pesa Pay Bill</H2>
        <TillImage />
        <ol className="list-decimal pl-[22px]">
          <li className="py-1">
            Open M-Pesa and select <b>Lipa na M-Pesa</b>.
          </li>
          <li className="py-1">
            Choose <b>Pay Bill</b>.
          </li>
          <li className="py-1">Enter the PayBill number shown above.</li>
          <li className="py-1">Enter YOUR NAME as the account number.</li>
          <li className="py-1">
            Enter the amount, then your M-Pesa PIN, and confirm.
          </li>
        </ol>

        <H2>Other ways to give</H2>
        <CardGrid>
          <Card title="In person">
            Give during the offering at any Sunday service, or hand it to the
            church treasurer.
          </Card>
          <Card title="Bank transfer">
            Bank, account name and account number to be added.
          </Card>
        </CardGrid>

        <H2>What your giving supports</H2>
        <Bullets
          items={[
            "Pastoral care and the day-to-day running of the church",
            "Children, youth and Sunday school programmes",
            "Evangelism, missions and community outreach",
            "Helping widows, orphans and families in need",
            "Church buildings and equipment",
          ]}
        />
      </Wrap>
    </>
  );
}
