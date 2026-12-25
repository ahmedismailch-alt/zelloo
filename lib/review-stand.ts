export type StandSize = "A6" | "A5";
export type StandLang = "de" | "fr" | "it" | "en";
export type StandTheme = "light" | "dark";

export const STAND_THEMES: { id: StandTheme; label: string }[] = [
  { id: "light", label: "Hell" },
  { id: "dark", label: "Dunkel" },
];

const PALETTES: Record<
  StandTheme,
  { background: string; ink: string; soft: string; muted: string }
> = {
  light: { background: "#ffffff", ink: "#000000", soft: "#404040", muted: "#3a3a3a" },
  dark: { background: "#000000", ink: "#ffffff", soft: "#d9d9d9", muted: "#d0d0d0" },
};

export const STAND_SIZES: Record<
  StandSize,
  { width: number; height: number; pageMm: [number, number] }
> = {
  A6: { width: 1240, height: 1748, pageMm: [105, 148] },
  A5: { width: 1748, height: 2480, pageMm: [148, 210] },
};

export const STAND_LANGS: { id: StandLang; label: string }[] = [
  { id: "de", label: "DE" },
  { id: "fr", label: "FR" },
  { id: "it", label: "IT" },
  { id: "en", label: "EN" },
];

type StandCopy = {
  headline: string;
  sub: string;
  scan: string;
  note: string;
};

// Neutral wording only: no star requests and no incentives (Google policy).
export const STAND_COPY: Record<StandLang, StandCopy> = {
  de: {
    headline: "Wie war Ihr Besuch?",
    sub: "Teilen Sie Ihre Erfahrung auf Google.",
    scan: "QR-Code mit der Handykamera scannen",
    note: "Ihre ehrliche Meinung hilft uns weiter.",
  },
  fr: {
    headline: "Comment était votre visite ?",
    sub: "Partagez votre expérience sur Google.",
    scan: "Scannez le code QR avec votre téléphone",
    note: "Votre avis honnête nous aide à progresser.",
  },
  it: {
    headline: "Com'è andata la vostra visita?",
    sub: "Condividete la vostra esperienza su Google.",
    scan: "Inquadrate il codice QR con il telefono",
    note: "La vostra opinione sincera ci aiuta a migliorare.",
  },
  en: {
    headline: "How was your visit?",
    sub: "Share your experience on Google.",
    scan: "Scan the QR code with your phone camera",
    note: "Your honest opinion helps us improve.",
  },
};

// Single-colour Google "G" (theSVG, viewBox 0 0 24 24), drawn in the theme ink so it prints in black and white.
const GOOGLE_G_PATH =
  "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z";

function drawGoogleMark(ctx: Ctx, cx: number, y: number, size: number, color: string) {
  ctx.save();
  ctx.translate(cx - size / 2, y);
  ctx.scale(size / 24, size / 24);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(GOOGLE_G_PATH));
  ctx.restore();
}

export type StandDrawOptions = {
  name: string;
  qr: HTMLCanvasElement | null;
  icon: HTMLImageElement | null;
  poweredBy: boolean;
  fontFamily: string;
  theme: StandTheme;
};

type Ctx = CanvasRenderingContext2D;

function roundRectPath(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrap(ctx: Ctx, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function paragraph(
  ctx: Ctx,
  text: string,
  cx: number,
  y: number,
  maxWidth: number,
  size: number,
  weight: number,
  color: string,
  fontFamily: string,
  lineHeight = 1.18
): number {
  ctx.font = `${weight} ${size}px ${fontFamily}`;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const lines = wrap(ctx, text, maxWidth);
  lines.forEach((line, index) => ctx.fillText(line, cx, y + index * size * lineHeight));
  return lines.length * size * lineHeight;
}

function measure(
  ctx: Ctx,
  text: string,
  maxWidth: number,
  size: number,
  weight: number,
  fontFamily: string,
  lineHeight = 1.18
): number {
  ctx.font = `${weight} ${size}px ${fontFamily}`;
  return wrap(ctx, text, maxWidth).length * size * lineHeight;
}

function drawGrayIcon(
  ctx: Ctx,
  icon: HTMLImageElement,
  x: number,
  y: number,
  h: number,
  invert: boolean
) {
  const w = (icon.naturalWidth / icon.naturalHeight) * h;
  const scratch = document.createElement("canvas");
  scratch.width = Math.max(1, Math.round(w));
  scratch.height = Math.max(1, Math.round(h));
  const sctx = scratch.getContext("2d");
  if (!sctx) return;
  sctx.drawImage(icon, 0, 0, scratch.width, scratch.height);
  const image = sctx.getImageData(0, 0, scratch.width, scratch.height);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const luminance = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    const gray = invert ? 255 - luminance : luminance;
    data[i] = gray;
    data[i + 1] = gray;
    data[i + 2] = gray;
  }
  sctx.putImageData(image, 0, 0);
  ctx.drawImage(scratch, x, y, w, h);
}

export function drawReviewStand(
  canvas: HTMLCanvasElement,
  size: StandSize,
  lang: StandLang,
  opts: StandDrawOptions
) {
  const { width: w, height: h } = STAND_SIZES[size];
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const u = w / 1000;
  const font = opts.fontFamily;
  const copy = STAND_COPY[lang];
  const cx = w / 2;
  const textWidth = w * 0.78;
  const { background, ink: INK, soft: SOFT, muted: MUTED } = PALETTES[opts.theme];
  const isDark = opts.theme === "dark";

  ctx.fillStyle = background;
  ctx.fillRect(0, 0, w, h);

  const frameInset = 36 * u;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7 * u;
  roundRectPath(ctx, frameInset, frameInset, w - frameInset * 2, h - frameInset * 2, 28 * u);
  ctx.stroke();

  const nameSize = 62 * u;
  const headSize = 88 * u;
  const subSize = 40 * u;
  const scanSize = 34 * u;
  const noteSize = 30 * u;
  const gap = 34 * u;

  const nameH = measure(ctx, opts.name, textWidth, nameSize, 800, font, 1.1);
  const headH = measure(ctx, copy.headline, textWidth, headSize, 800, font, 1.08);
  const subH = measure(ctx, copy.sub, textWidth, subSize, 500, font, 1.25);
  const scanH = measure(ctx, copy.scan, textWidth, scanSize, 700, font, 1.25);
  const noteH = measure(ctx, copy.note, textWidth, noteSize, 500, font, 1.25);
  const footerH = opts.poweredBy ? 56 * u : 0;

  const top = frameInset + 70 * u;
  const bottom = h - frameInset - 40 * u - footerH;
  const markSize = 76 * u;
  const fixed = nameH + headH + subH + scanH + noteH + markSize + gap * 7 + 4 * u;
  const available = bottom - top - fixed;
  const boxSize = Math.max(w * 0.34, Math.min(w * 0.6, available));

  let y = top;
  y += paragraph(ctx, opts.name, cx, y, textWidth, nameSize, 800, INK, font, 1.1) + gap;

  ctx.fillStyle = INK;
  ctx.fillRect(cx - 60 * u, y, 120 * u, 4 * u);
  y += 4 * u + gap;

  y += paragraph(ctx, copy.headline, cx, y, textWidth, headSize, 800, INK, font, 1.08) + gap * 0.6;
  y += paragraph(ctx, copy.sub, cx, y, textWidth, subSize, 500, SOFT, font, 1.25) + gap;

  drawGoogleMark(ctx, cx, y, markSize, INK);
  y += markSize + gap;

  const boxX = cx - boxSize / 2;
  const radius = boxSize * 0.06;
  // The QR needs a white quiet zone with dark modules in both themes, or cameras cannot read it.
  ctx.fillStyle = "#ffffff";
  roundRectPath(ctx, boxX, y, boxSize, boxSize, radius);
  ctx.fill();
  if (!isDark) {
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 9 * u;
    roundRectPath(ctx, boxX + 4.5 * u, y + 4.5 * u, boxSize - 9 * u, boxSize - 9 * u, radius);
    ctx.stroke();
  }
  if (opts.qr) {
    const pad = boxSize * 0.08;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(opts.qr, boxX + pad, y + pad, boxSize - pad * 2, boxSize - pad * 2);
    ctx.imageSmoothingEnabled = true;
  }
  y += boxSize + gap;

  y += paragraph(ctx, copy.scan, cx, y, textWidth, scanSize, 700, INK, font, 1.25) + gap * 0.6;
  paragraph(ctx, copy.note, cx, y, textWidth, noteSize, 500, MUTED, font, 1.25);

  if (opts.poweredBy) {
    const iconH = 30 * u;
    ctx.font = `700 ${26 * u}px ${font}`;
    const label = "zelloo.ch";
    const labelW = ctx.measureText(label).width;
    const iconW = opts.icon ? (opts.icon.naturalWidth / opts.icon.naturalHeight) * iconH : 0;
    const spacing = opts.icon ? 12 * u : 0;
    const totalW = iconW + spacing + labelW;
    const startX = cx - totalW / 2;
    const baseY = h - frameInset - 40 * u;
    if (opts.icon) drawGrayIcon(ctx, opts.icon, startX, baseY - iconH + 4 * u, iconH, isDark);
    ctx.fillStyle = MUTED;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(label, startX + iconW + spacing, baseY);
  }
}
