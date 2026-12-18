"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "60136328253";

const SERVICE_LABELS: Record<string, string> = {
  wedding: "Wedding Photography",
  video: "Wedding Videography",
  both: "Photo + Video",
  engagement: "Engagement / Pre-wedding",
  other: "Other",
};

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    wedding_date: "",
    location: "",
    service: "",
    message: "",
  });
  const [saving, setSaving] = useState(false);

  const update = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    setSaving(true);

    // Build WhatsApp message
    const lines = [
      "Hi Afiq! I'd like to enquire about your photography services. 📸",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
    ];
    if (form.wedding_date) lines.push(`Wedding Date: ${form.wedding_date}`);
    if (form.location) lines.push(`Location: ${form.location}`);
    if (form.service) lines.push(`Service: ${SERVICE_LABELS[form.service] || form.service}`);
    if (form.message) lines.push("", form.message);

    const text = encodeURIComponent(lines.join("\n"));
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

    // Save inquiry to Supabase (fire and forget — don't block WhatsApp)
    try {
      await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      // Silent fail — WhatsApp is the primary channel
    }

    // Open WhatsApp
    window.open(waUrl, "_blank");
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
            Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
            Phone *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors"
            placeholder="+60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
            Wedding Date
          </label>
          <input
            type="date"
            value={form.wedding_date}
            onChange={(e) => update("wedding_date", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-3 text-ink focus:border-clay focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
            Location
          </label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors"
            placeholder="City / Venue"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
          Service
        </label>
        <select
          value={form.service}
          onChange={(e) => update("service", e.target.value)}
          className="w-full bg-transparent border-b border-line px-0 py-3 text-ink focus:border-clay focus:outline-none transition-colors"
        >
          <option value="" className="bg-paper">Select</option>
          <option value="wedding" className="bg-paper">Wedding Photography</option>
          <option value="video" className="bg-paper">Wedding Videography</option>
          <option value="both" className="bg-paper">Photo + Video</option>
          <option value="engagement" className="bg-paper">Engagement</option>
          <option value="other" className="bg-paper">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-2">
          Tell me about your day
        </label>
        <textarea
          rows={5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="w-full bg-transparent border-b border-line px-0 py-3 text-ink placeholder:text-ink-faint focus:border-clay focus:outline-none transition-colors resize-none"
          placeholder="Venue, guest count, anything special..."
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="mt-4 px-10 py-4 bg-ink text-paper text-[11px] tracking-[0.2em] uppercase hover:bg-clay transition-all duration-300 disabled:opacity-50"
      >
        {saving ? "Opening WhatsApp..." : "Send via WhatsApp →"}
      </button>
    </form>
  );
}
