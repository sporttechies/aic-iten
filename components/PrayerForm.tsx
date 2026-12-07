"use client";

import { useState } from "react";
import { initialPrayers } from "@/app/data";
import { H2 } from "@/components/ui";

const label = "mb-1 mt-4 block font-semibold";
const field = "w-full rounded-md border border-line bg-surf p-3 text-ink";

export default function PrayerForm() {
  const [prayers, setPrayers] = useState<string[]>(initialPrayers);
  const [name, setName] = useState("");
  const [request, setRequest] = useState("");
  const [visibility, setVisibility] = useState<"p" | "c">("p");
  const [message, setMessage] = useState<string | null>(null);

  const send = () => {
    const text = request.trim();
    if (!text) {
      setMessage("Write your request first, then select Send request.");
      return;
    }
    if (visibility === "c") setPrayers((p) => [text, ...p]);
    setMessage("Request sent. We are praying with you.");
    setRequest("");
    setName("");
  };

  return (
    <>
      <form onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="pn" className={label}>
          Your name (optional)
        </label>
        <input
          id="pn"
          className={field}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="pt" className={label}>
          Your request
        </label>
        <textarea
          id="pt"
          rows={4}
          className={field}
          value={request}
          onChange={(e) => setRequest(e.target.value)}
        />
        <label htmlFor="pv" className={label}>
          Who can see it?
        </label>
        <select
          id="pv"
          className={field}
          value={visibility}
          onChange={(e) => setVisibility(e.target.value as "p" | "c")}
        >
          <option value="p">Prayer team only</option>
          <option value="c">Share with the congregation</option>
        </select>
        <button
          type="button"
          onClick={send}
          className="mt-[18px] cursor-pointer rounded-md bg-brand px-[26px] py-[13px] text-[1.1rem] font-semibold text-white hover:brightness-110"
        >
          Send request
        </button>
      </form>
      {message && (
        <div
          role="status"
          className="mt-[18px] rounded-md border-l-[6px] border-brand bg-surf px-4 py-3.5"
        >
          {message}
        </div>
      )}
      <H2>Prayer wall</H2>
      <ul>
        {prayers.map((p, i) => (
          <li key={i} className="border-b border-line py-[10px]">
            {p}
          </li>
        ))}
      </ul>
    </>
  );
}
