import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";
import { Lock } from "lucide-react";
import { getFirebaseDb } from "@/lib/firebase";

// Realtime Database value that controls access for this app:
// /apps/cci-mcp/accessible = "yes" | "no"
const ACCESS_PATH = "apps/cci-mcp/accessible";

// Only an explicit "no"/false locks the app. A missing value or any
// error keeps the app usable (fail-open).
function isBlocked(value: unknown): boolean {
  if (value === false) return true;
  if (typeof value === "string") {
    return ["no", "false"].includes(value.trim().toLowerCase());
  }
  return false;
}

export function AccessGate({ children }: { children: React.ReactNode }) {
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    try {
      return onValue(
        ref(getFirebaseDb(), ACCESS_PATH),
        (snap) => setBlocked(isBlocked(snap.val())),
        (err) => {
          console.warn("Access check unavailable, allowing access:", err);
          setBlocked(false);
        },
      );
    } catch (err) {
      console.warn("Access check unavailable, allowing access:", err);
    }
  }, []);

  if (!blocked) return <>{children}</>;

  // Render nothing of the app underneath, so it can't be revealed by hiding the overlay.
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="access-title"
      aria-describedby="access-message"
      className="fixed inset-0 z-[9999] grid place-items-center bg-black/70 p-4"
    >
      <div className="w-full max-w-md rounded-lg border border-zinc-200 bg-white p-6 text-center shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">
          <Lock className="h-6 w-6" />
        </div>
        <h2 id="access-title" className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
          Access unavailable
        </h2>
        <p id="access-message" className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          This application is currently not accessible. Please contact the administrator.
        </p>
      </div>
    </div>
  );
}
