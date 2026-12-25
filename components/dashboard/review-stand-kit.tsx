"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";
import {
  drawReviewStand,
  STAND_LANGS,
  STAND_SIZES,
  STAND_THEMES,
  type StandLang,
  type StandSize,
  type StandTheme,
} from "@/lib/review-stand";

type Props = {
  restaurantName: string;
  googleReviewUrl: string | null;
};

const SIZE_OPTIONS: StandSize[] = ["A6", "A5"];

function subscribeNever() {
  return () => {};
}

function isTouchDevice() {
  return window.matchMedia("(pointer: coarse)").matches;
}

function loadIcon(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = "/images/zelloo-logo-icon.png";
  });
}

export function ReviewStandKit({ restaurantName, googleReviewUrl }: Props) {
  const [size, setSize] = useState<StandSize>("A6");
  const [lang, setLang] = useState<StandLang>("de");
  const [theme, setTheme] = useState<StandTheme>("light");
  const [poweredBy, setPoweredBy] = useState(true);
  const [icon, setIcon] = useState<HTMLImageElement | null>(null);
  const [printSrc, setPrintSrc] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const previewRef = useRef<HTMLCanvasElement>(null);
  const qrWrapperRef = useRef<HTMLDivElement>(null);
  const isTouch = useSyncExternalStore(subscribeNever, isTouchDevice, () => false);

  useEffect(() => {
    let cancelled = false;
    void loadIcon().then((image) => {
      if (!cancelled) setIcon(image);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const render = useCallback(async () => {
    const canvas = previewRef.current;
    if (!canvas) return;
    await document.fonts.ready;
    const qr = qrWrapperRef.current?.querySelector("canvas") ?? null;
    drawReviewStand(canvas, size, lang, {
      name: restaurantName,
      qr,
      icon,
      poweredBy,
      theme,
      fontFamily: getComputedStyle(document.body).fontFamily || "sans-serif",
    });
  }, [size, lang, theme, restaurantName, icon, poweredBy]);

  useEffect(() => {
    if (!googleReviewUrl) return;
    void render();
  }, [render, googleReviewUrl]);

  const filenameBase = `zelloo-google-stand-${size.toLowerCase()}-${lang}-${theme}`;

  function download() {
    const canvas = previewRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${filenameBase}.png`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  }

  async function savePdf() {
    const canvas = previewRef.current;
    if (!canvas) return;
    setActionError(null);
    setBusy(true);
    try {
      const { jsPDF } = await import("jspdf");
      const [pageWidth, pageHeight] = STAND_SIZES[size].pageMm;
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [pageWidth, pageHeight],
      });
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, pageWidth, pageHeight);
      pdf.save(`${filenameBase}.pdf`);
    } catch (error) {
      console.error(error);
      setActionError("Das PDF konnte nicht erstellt werden. Bitte versuchen Sie es erneut.");
    } finally {
      setBusy(false);
    }
  }

  function print() {
    const canvas = previewRef.current;
    if (!canvas) return;
    setPrintSrc(canvas.toDataURL("image/png"));
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => window.print());
    });
  }

  return (
    <>
      <section
        aria-labelledby="review-stand-title"
        className="mt-6 mb-6 rounded-2xl border bg-white p-4 print:hidden"
      >
        <h2 id="review-stand-title" className="text-lg font-black">
          Google-Bewertungsaufsteller
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-gray-500">
          Schwarz-weiss, druckfertig. Der QR-Code führt direkt zu Ihrer Google-Bewertungsseite.
        </p>

        {!googleReviewUrl ? (
          <div role="status" className="mt-4 rounded-xl bg-gray-50 p-4 text-sm leading-relaxed">
            <p className="font-bold">Noch kein Google-Bewertungslink hinterlegt.</p>
            <p className="mt-1 text-gray-600">
              Tragen Sie den Link in den Einstellungen unter „Logo und Farbe“ ein. Danach
              erscheint hier die Vorlage.
            </p>
            <Link
              href="/dashboard/settings"
              className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-black px-4 font-bold text-white"
            >
              Zu den Einstellungen
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Papiergrösse">
              {SIZE_OPTIONS.map((option) => {
                const active = option === size;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSize(option)}
                    className={`min-h-11 rounded-xl border px-3 text-sm font-bold transition-colors ${
                      active
                        ? "border-orange-500 bg-orange-50 text-black"
                        : "border-gray-200 bg-white text-gray-700"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 grid grid-cols-4 gap-2" role="group" aria-label="Sprache">
              {STAND_LANGS.map((option) => {
                const active = option.id === lang;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLang(option.id)}
                    className={`min-h-11 rounded-xl border px-3 text-sm font-bold transition-colors ${
                      active
                        ? "border-orange-500 bg-orange-50 text-black"
                        : "border-gray-200 bg-white text-gray-700"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2" role="group" aria-label="Farbe">
              {STAND_THEMES.map((option) => {
                const active = option.id === theme;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTheme(option.id)}
                    className={`min-h-11 rounded-xl border px-3 text-sm font-bold transition-colors ${
                      active
                        ? "border-orange-500 bg-orange-50 text-black"
                        : "border-gray-200 bg-white text-gray-700"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="mx-auto mt-4 max-w-72 overflow-hidden rounded-xl border bg-gray-100">
              <canvas
                ref={previewRef}
                role="img"
                aria-label={`Vorschau Google-Bewertungsaufsteller ${size}`}
                className="block h-auto w-full"
              />
            </div>

            <label className="mt-4 flex min-h-11 items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={poweredBy}
                onChange={(event) => setPoweredBy(event.target.checked)}
                className="h-5 w-5 accent-orange-500"
              />
              <span>Zelloo-Logo klein anzeigen</span>
            </label>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => void savePdf()}
                disabled={busy}
                className="min-h-12 flex-1 rounded-xl bg-orange-500 px-4 font-bold text-black transition-colors hover:bg-orange-400 disabled:opacity-60"
              >
                {busy ? "Wird erstellt…" : `Als PDF speichern (${size})`}
              </button>
              {!isTouch && (
                <button
                  type="button"
                  onClick={print}
                  className="min-h-12 flex-1 rounded-xl border border-gray-300 px-4 font-semibold"
                >
                  {`Drucken (${size})`}
                </button>
              )}
              <button
                type="button"
                onClick={download}
                className="min-h-12 flex-1 rounded-xl border border-gray-300 px-4 font-semibold"
              >
                Als Bild speichern
              </button>
            </div>
            {actionError && (
              <p role="alert" className="mt-2 text-xs text-red-700">
                {actionError}
              </p>
            )}
            <p className="mt-3 text-xs leading-relaxed text-gray-500">
              Beim Drucken Seitengrösse und „Originalgrösse“ prüfen. Der Aufsteller bittet nur um
              eine ehrliche Meinung, ohne Sterne-Vorgabe und ohne Gegenleistung, so wie es die
              Google-Richtlinien verlangen.
            </p>
            {theme === "dark" && (
              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                Die dunkle Variante braucht viel Tinte. Für den Druck im Lokal empfehlen wir die
                helle Variante; die dunkle eignet sich für die Druckerei.
              </p>
            )}
          </>
        )}

        {googleReviewUrl && (
          <div ref={qrWrapperRef} aria-hidden="true" className="hidden">
            <QRCodeCanvas value={googleReviewUrl} size={1024} marginSize={0} level="M" />
          </div>
        )}
      </section>

      {printSrc && (
        <div className="hidden print:block">
          <style>{`@page { size: ${size}; margin: 0 }`}</style>
          { }
          <img src={printSrc} alt="" className="block h-screen w-full object-contain" />
        </div>
      )}
    </>
  );
}
