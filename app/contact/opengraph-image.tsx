import { ogSize, renderOg } from "@/lib/og";

export const alt = "Orixen Digital: Contact";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Contact", title: "Get a fixed quote for your website or custom software." });
}
