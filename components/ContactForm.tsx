"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { ArrowRight, Mail } from "./Icons";

export default function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [error, setError] = useState("");

  const compose = (form: HTMLFormElement) => {
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) || "").trim();
    const name = get("name");
    const message = get("message");
    if (!name || !message) {
      setError("Please add your name and a short description of what you need.");
      return null;
    }
    setError("");
    const lines = [
      `Hi Orixen Digital, I'm ${name}${get("business") ? ` from ${get("business")}` : ""}.`,
      get("service") ? `I'm interested in: ${get("service")}.` : "",
      "",
      message,
      "",
      get("phone") ? `You can reach me at ${get("phone")}.` : "",
    ];
    const body = lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
    return { subject: `Project enquiry from ${name}`, body };
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const msg = compose(e.currentTarget);
    if (!msg) return;
    window.open(`${CONTACT.whatsappLink}?text=${encodeURIComponent(msg.body)}`, "_blank", "noopener");
  };

  const onEmail = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form;
    if (!form) return;
    const msg = compose(form);
    if (!msg) return;
    window.location.href = `${CONTACT.emailLink}?subject=${encodeURIComponent(msg.subject)}&body=${encodeURIComponent(msg.body)}`;
  };

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Your name</span>
          <input name="name" autoComplete="name" required className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">
            Business <span className="font-normal text-muted">(optional)</span>
          </span>
          <input name="business" autoComplete="organization" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Phone or email</span>
          <input name="phone" autoComplete="tel" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">What do you need?</span>
          <select name="service" defaultValue={defaultService} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235D6370%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10">
            <option value="">Not sure yet</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Support and maintenance">Support and maintenance</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">Tell us about the project</span>
          <textarea
            name="message"
            required
            rows={5}
            className="field resize-y"
            placeholder="For example: a billing system for two restaurant outlets with KOT printing and daily reports."
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-accent">
          Send on WhatsApp <ArrowRight />
        </button>
        <button type="button" onClick={onEmail} className="btn-outline">
          <Mail /> Send by email
        </button>
      </div>
      <p className="mt-4 text-sm text-muted">
        Opens WhatsApp or your email app with the message filled in. Nothing is stored on this site.
      </p>
    </form>
  );
}
