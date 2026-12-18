"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const STATUSES = ["new", "replied", "booked", "archived"] as const;

const COLORS: Record<string, string> = {
  new: "bg-clay/15 text-clay",
  replied: "bg-ink/10 text-ink",
  booked: "bg-green-600/15 text-green-700",
  archived: "bg-ink-faint/20 text-ink-faint",
};

export default function InquiryStatus({ id, status }: { id: string; status: string }) {
  const [current, setCurrent] = useState(status);
  const router = useRouter();

  const handleChange = async (next: string) => {
    setCurrent(next);
    await fetch(`/api/inquiries/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    router.refresh();
  };

  return (
    <select
      value={current}
      onChange={(e) => handleChange(e.target.value)}
      className={`text-[11px] tracking-wider uppercase px-3 py-1.5 border-none cursor-pointer ${COLORS[current] || COLORS.new}`}
    >
      {STATUSES.map((s) => (
        <option key={s} value={s} className="bg-paper text-ink">
          {s}
        </option>
      ))}
    </select>
  );
}
