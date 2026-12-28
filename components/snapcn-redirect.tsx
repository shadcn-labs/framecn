"use client";

import { useEffect, useState } from "react";

const SNAPCN_URL = "https://snapcn.dev";
const DELAY_SECONDS = 30;

export const SnapcnRedirect = () => {
  const [secondsLeft, setSecondsLeft] = useState(DELAY_SECONDS);
  const [cancelled, setCancelled] = useState(false);

  useEffect(() => {
    if (cancelled) {
      return;
    }
    // Counts from a deadline because background tabs throttle timers.
    const deadline = Date.now() + DELAY_SECONDS * 1000;
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        clearInterval(timer);
        window.location.replace(SNAPCN_URL);
      }
    }, 250);
    return () => clearInterval(timer);
  }, [cancelled]);

  return (
    <aside className="redirect">
      <noscript>
        <meta httpEquiv="refresh" content={`${DELAY_SECONDS};url=${SNAPCN_URL}`} />
      </noscript>
      <p role="timer">
        {cancelled
          ? "You’re staying on this page."
          : `Taking you to snapcn.dev in ${secondsLeft}s`}
      </p>
      <div className="actions">
        {cancelled ? null : (
          <button type="button" onClick={() => setCancelled(true)}>
            Stay here
          </button>
        )}
        <a className="primary" href={SNAPCN_URL}>
          Go to snapcn
        </a>
      </div>
    </aside>
  );
};
