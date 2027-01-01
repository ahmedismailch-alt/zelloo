import { readGoogleReviewUrl } from "./branding";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SWISS_ZIP = /^[1-9]\d{3}$/;
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;

export const MAX_LOGO_BYTES = 5 * 1024 * 1024;
const MAX_METADATA_VALUE = 500;

export function cleanText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLength) return null;
  if (CONTROL_CHARS.test(trimmed)) return null;
  return trimmed;
}

export function cleanEmail(value: unknown): string | null {
  const text = cleanText(value, 200);
  if (!text) return null;
  const lower = text.toLowerCase();
  return EMAIL.test(lower) ? lower : null;
}

export function cleanSwissZip(value: unknown): string | null {
  const text = cleanText(value, 4);
  return text && SWISS_ZIP.test(text) ? text : null;
}

// Google hosts only; the result must also fit a Stripe metadata value.
export function cleanReviewLink(value: unknown): string | null {
  const link = readGoogleReviewUrl(value);
  return link && link.length <= MAX_METADATA_VALUE ? link : null;
}

export type LogoKind = { contentType: string; extension: string };

// Detects the real image type from the first bytes; the client MIME type is not trusted.
export function detectLogoKind(bytes: Uint8Array): LogoKind | null {
  if (
    bytes.length > 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return { contentType: "image/png", extension: "png" };
  }
  if (bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { contentType: "image/jpeg", extension: "jpg" };
  }
  if (
    bytes.length > 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  ) {
    return { contentType: "image/webp", extension: "webp" };
  }
  return null;
}
