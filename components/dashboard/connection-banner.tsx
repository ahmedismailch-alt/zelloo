type Props = {
  lost: boolean;
  soundOn: boolean;
  onRetry: () => void;
};

export function ConnectionBanner({ lost, soundOn, onRetry }: Props) {
  if (!lost) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="bg-zinc-900 px-5 py-3 text-white shadow-lg"
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-lg font-black animate-pulse">Keine Verbindung!</p>
          <p className="text-sm font-semibold">
            Neue Bestellungen werden evtl. nicht angezeigt. Bitte Internet
            prüfen.
            {!soundOn && " Ton ist aus."}
          </p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="min-h-11 shrink-0 rounded-lg bg-white px-4 text-sm font-black text-black"
        >
          Erneut laden
        </button>
      </div>
    </div>
  );
}
