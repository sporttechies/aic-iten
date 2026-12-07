import { Clock } from "lucide-react";
import type { EventItem } from "@/app/data";

export default function EventRow({ e }: { e: EventItem }) {
  return (
    <div className="flex gap-[18px] border-b border-line py-[18px]">
      <div className="w-[68px] shrink-0 self-start bg-nav py-2 text-center leading-[1.1] text-white">
        {e.month}
        <b className="block text-[1.8rem]">{e.day}</b>
      </div>
      <div>
        <h3 className="text-[1.2rem] font-bold">{e.title}</h3>
        <p className="flex items-center gap-1.5 text-mut">
          <Clock size={16} className="text-brand" aria-hidden="true" />
          {e.time}
        </p>
        <p className="text-mut">{e.detail}</p>
      </div>
    </div>
  );
}
