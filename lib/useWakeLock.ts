"use client";

import { useEffect, useState } from "react";

// asks the browser to keep the screen on while `enabled` is true.
// `attempt` lets a button retry, because some phones only allow it after a tap.
export function useWakeLock(enabled: boolean, attempt = 0) {
  const [active, setActive] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (!("wakeLock" in navigator)) {
      setSupported(false);
      return;
    }
    if (!enabled) {
      setActive(false);
      return;
    }

    let lock: WakeLockSentinel | null = null;
    let cancelled = false;

    async function acquire() {
      try {
        const got = await navigator.wakeLock.request("screen");
        if (cancelled) {
          void got.release();
          return;
        }
        lock = got;
        setActive(true);
        got.addEventListener("release", () => setActive(false));
      } catch {
        setActive(false);
      }
    }

    void acquire();

    // the lock is dropped when the tab is hidden, so take it again when the person comes back
    function onVisible() {
      if (document.visibilityState === "visible") void acquire();
    }
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
      void lock?.release();
    };
  }, [enabled, attempt]);

  return { active, supported };
}
