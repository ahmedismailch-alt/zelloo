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
  rateOn: string;
  scan: string;
  note: string;
};

// Neutral wording only: no star requests and no incentives (Google policy).
export const STAND_COPY: Record<StandLang, StandCopy> = {
  de: {
    headline: "Wie war Ihr Besuch?",
    sub: "Teilen Sie Ihre Erfahrung mit uns.",
    rateOn: "Bewerten Sie uns auf",
    scan: "QR-Code mit der Handykamera scannen",
    note: "Ihre ehrliche Meinung hilft uns weiter.",
  },
  fr: {
    headline: "Comment était votre visite ?",
    sub: "Partagez votre expérience avec nous.",
    rateOn: "Évaluez-nous sur",
    scan: "Scannez le code QR avec votre téléphone",
    note: "Votre avis honnête nous aide à progresser.",
  },
  it: {
    headline: "Com'è andata la vostra visita?",
    sub: "Condividete la vostra esperienza con noi.",
    rateOn: "Recensiteci su",
    scan: "Inquadrate il codice QR con il telefono",
    note: "La vostra opinione sincera ci aiuta a migliorare.",
  },
  en: {
    headline: "How was your visit?",
    sub: "Share your experience with us.",
    rateOn: "Review us on",
    scan: "Scan the QR code with your phone camera",
    note: "Your honest opinion helps us improve.",
  },
};

// Single-colour Google wordmark (theSVG, viewBox 0 0 512 168), drawn in the theme ink so it prints in black and white.
const GOOGLE_WORDMARK_PATH =
  "m496.052 102.672l14.204 9.469c-4.61 6.79-15.636 18.44-34.699 18.44c-23.672 0-41.301-18.315-41.301-41.614c0-24.793 17.816-41.613 39.308-41.613c21.616 0 32.206 17.193 35.633 26.475l1.869 4.735l-55.692 23.049c4.236 8.348 10.84 12.584 20.183 12.584c9.345 0 15.823-4.61 20.495-11.525M452.384 87.66l37.19-15.45c-2.056-5.17-8.16-8.845-15.45-8.845c-9.281 0-22.176 8.223-21.74 24.295 M407.407 4.931h17.94v121.85h-17.94z M379.125 50.593h17.318V124.6c0 30.711-18.128 43.357-39.558 43.357c-20.183 0-32.33-13.58-36.878-24.606l15.885-6.604c2.865 6.79 9.78 14.827 20.993 14.827c13.767 0 22.24-8.535 22.24-24.482v-5.98h-.623c-4.112 4.983-11.961 9.468-21.928 9.468c-20.807 0-39.87-18.128-39.87-41.488c0-23.486 19.063-41.8 39.87-41.8c9.905 0 17.816 4.423 21.928 9.282h.623zm1.245 38.499c0-14.702-9.78-25.417-22.239-25.417c-12.584 0-23.174 10.715-23.174 25.417c0 14.514 10.59 25.042 23.174 25.042c12.46.063 22.24-10.528 22.24-25.042 M218.216 88.78c0 23.984-18.688 41.613-41.613 41.613c-22.924 0-41.613-17.691-41.613-41.613c0-24.108 18.689-41.675 41.613-41.675c22.925 0 41.613 17.567 41.613 41.675m-18.19 0c0-14.95-10.84-25.23-23.423-25.23S153.18 73.83 153.18 88.78c0 14.826 10.84 25.23 23.423 25.23c12.584 0 23.423-10.404 23.423-25.23 M309.105 88.967c0 23.984-18.689 41.613-41.613 41.613c-22.925 0-41.613-17.63-41.613-41.613c0-24.108 18.688-41.613 41.613-41.613c22.924 0 41.613 17.443 41.613 41.613m-18.253 0c0-14.95-10.839-25.23-23.423-25.23s-23.423 10.28-23.423 25.23c0 14.826 10.84 25.23 23.423 25.23c12.646 0 23.423-10.466 23.423-25.23 M66.59 112.328c-26.102 0-46.534-21.056-46.534-47.158c0-26.101 20.432-47.157 46.534-47.157c14.079 0 24.357 5.544 31.957 12.646l12.522-12.521C100.479 7.984 86.338.258 66.59.258C30.833.259.744 29.414.744 65.17s30.089 64.912 65.846 64.912c19.312 0 33.889-6.354 45.289-18.19c11.711-11.712 15.324-28.158 15.324-41.489c0-4.174-.498-8.472-1.059-11.649H66.59v17.318h42.423c-1.246 10.84-4.672 18.253-9.718 23.298c-6.105 6.168-15.76 12.958-32.705 12.958";
const GOOGLE_WORDMARK_RATIO = 512 / 168;

function drawGoogleMark(ctx: Ctx, cx: number, y: number, height: number, color: string) {
  const width = height * GOOGLE_WORDMARK_RATIO;
  ctx.save();
  ctx.translate(cx - width / 2, y);
  ctx.scale(height / 168, height / 168);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(GOOGLE_WORDMARK_PATH));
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
  const rateSize = 40 * u;
  const rateH = measure(ctx, copy.rateOn, textWidth, rateSize, 700, font, 1.2);
  const footerH = opts.poweredBy ? 56 * u : 0;

  const top = frameInset + 70 * u;
  const bottom = h - frameInset - 40 * u - footerH;
  const markSize = 92 * u;
  const fixed =
    nameH + headH + subH + scanH + noteH + rateH + markSize + gap * 7.3 + 4 * u;
  const available = bottom - top - fixed;
  const boxSize = Math.max(w * 0.34, Math.min(w * 0.6, available));

  let y = top;
  y += paragraph(ctx, opts.name, cx, y, textWidth, nameSize, 800, INK, font, 1.1) + gap;

  ctx.fillStyle = INK;
  ctx.fillRect(cx - 60 * u, y, 120 * u, 4 * u);
  y += 4 * u + gap;

  y += paragraph(ctx, copy.headline, cx, y, textWidth, headSize, 800, INK, font, 1.08) + gap * 0.6;
  y += paragraph(ctx, copy.sub, cx, y, textWidth, subSize, 500, SOFT, font, 1.25) + gap;

  y += paragraph(ctx, copy.rateOn, cx, y, textWidth, rateSize, 700, INK, font, 1.2) + gap * 0.3;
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
