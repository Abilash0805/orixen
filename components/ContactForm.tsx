"use client";

import { useMemo, useRef, useState, type MouseEvent } from "react";
import { CONTACT } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { ArrowRight, Mail, WhatsApp } from "./Icons";

type Fields = { name: string; business: string; phone: string; service: string; message: string };

const WHATSAPP_NUMBER = CONTACT.phoneE164.replace(/\D/g, "");

export default function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [f, setF] = useState<Fields>({ name: "", business: "", phone: "", service: defaultService, message: "" });
  const [errors, setErrors] = useState<Partial<Record<"name" | "message", string>>>({});
  const [copied, setCopied] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (k === "name" || k === "message") setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const { subject, body } = useMemo(() => {
    const name = f.name.trim();
    const lines = [
      `Hi Orixen Digital, I'm ${name || "interested in working with you"}${f.business.trim() ? ` from ${f.business.trim()}` : ""}.`,
      f.service ? `I'm interested in: ${f.service}.` : "",
      "",
      f.message.trim(),
      "",
      f.phone.trim() ? `You can reach me at ${f.phone.trim()}.` : "",
    ];
    return {
      subject: `Project enquiry${name ? ` from ${name}` : ""}`,
      body: lines.join("\n").replace(/\n{3,}/g, "\n\n").trim(),
    };
  }, [f]);

  // Real links rather than window.open: they are never popup-blocked and work in in-app browsers.
  const enc = encodeURIComponent;
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${enc(body)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(CONTACT.email)}&su=${enc(subject)}&body=${enc(body)}`;
  const mailtoHref = `mailto:${CONTACT.email}?subject=${enc(subject)}&body=${enc(body)}`;

  const validate = (e: MouseEvent) => {
    const next: typeof errors = {};
    if (!f.name.trim()) next.name = "Please add your name.";
    if (!f.message.trim()) next.message = "Please describe what you need in a line or two.";
    setErrors(next);
    if (next.name || next.message) {
      e.preventDefault();
      (next.name ? nameRef : messageRef).current?.focus();
    }
  };

  const copy = async () => {
    const text = `To: ${CONTACT.email}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const fieldCls = (bad?: string) =>
    `field ${bad ? "border-red-600 focus:border-red-600 focus:ring-red-600/20" : ""}`;

  return (
    <form onSubmit={(e) => e.preventDefault()} noValidate className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Your name</span>
          <input
            ref={nameRef}
            value={f.name}
            onChange={set("name")}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
            className={fieldCls(errors.name)}
          />
          {errors.name && (
            <span id="err-name" className="mt-1.5 block text-sm text-red-700">{errors.name}</span>
          )}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">
            Business <span className="font-normal text-muted">(optional)</span>
          </span>
          <input value={f.business} onChange={set("business")} autoComplete="organization" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">
            Phone or email <span className="font-normal text-muted">(optional)</span>
          </span>
          <input value={f.phone} onChange={set("phone")} autoComplete="tel" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">What do you need?</span>
          <select
            value={f.service}
            onChange={set("service")}
            className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235D6370%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10"
          >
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
            ref={messageRef}
            value={f.message}
            onChange={set("message")}
            rows={5}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "err-message" : undefined}
            className={`${fieldCls(errors.message)} resize-y`}
            placeholder="For example: a billing system for two restaurant outlets with KOT printing and daily reports."
          />
          {errors.message && (
            <span id="err-message" className="mt-1.5 block text-sm text-red-700">{errors.message}</span>
          )}
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={validate} className="btn bg-[#128C4B] text-white hover:bg-[#0E7A40]">
          <WhatsApp className="h-4 w-4" /> Send on WhatsApp <ArrowRight />
        </a>
        <a href={gmailHref} target="_blank" rel="noopener noreferrer" onClick={validate} className="btn-outline">
          <Mail /> Send via Gmail
        </a>
        <a href={mailtoHref} onClick={validate} className="btn-outline">
          Other email app
        </a>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        Your message opens ready to send. If nothing opens,{" "}
        <button type="button" onClick={copy} className="link">
          {copied ? "copied" : "copy the message"}
        </button>{" "}
        and send it to <span className="font-medium text-ink">{CONTACT.email}</span> or WhatsApp{" "}
        <span className="font-medium text-ink">{CONTACT.phoneDisplay}</span>.
      </p>
    </form>
  );
}
