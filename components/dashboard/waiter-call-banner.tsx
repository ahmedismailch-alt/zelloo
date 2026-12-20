import { describeCall } from "../../lib/table-actions";
import type { WaiterCall } from "../../lib/use-waiter-calls";

type Props = {
  calls: WaiterCall[];
  now: number;
  onResolve: (callId: string) => void;
};

export function WaiterCallBanner({ calls, now, onResolve }: Props) {
  if (calls.length === 0) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="flex max-h-56 flex-col gap-2 overflow-y-auto bg-orange-500 px-5 py-3 text-black shadow-lg"
    >
      {calls.map((call) => {
        const minutes = Math.max(
          0,
          Math.floor((now - new Date(call.createdAt).getTime()) / 60000)
        );
        return (
          <div
            key={call.id}
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-lg font-black animate-pulse break-words">
                Tisch {call.table} · {describeCall(call.kind, call.detail)}
              </p>
              <p className="text-sm font-semibold">
                {minutes === 0 ? "Gerade eben" : `Seit ${minutes} Min.`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onResolve(call.id)}
              className="min-h-11 shrink-0 rounded-lg bg-black px-4 text-sm font-black text-white"
            >
              Erledigt
            </button>
          </div>
        );
      })}
    </div>
  );
}
