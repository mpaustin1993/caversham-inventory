"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

// The API on Render spins down when idle, so the first request after a
// quiet spell can take up to a minute. Explain the wait once it's noticeable.
const SLOW_LOAD_MS = 3000;

export function LoadingState() {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_LOAD_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex h-48 flex-col items-center justify-center gap-3 rounded-md border px-4"
    >
      <Loader2 className="size-6 animate-spin text-muted-foreground" />
      <p className="text-sm font-medium">Loading inventory…</p>
      {slow && (
        <p className="max-w-sm text-sm text-muted-foreground">
          The server is waking up after being idle. This can take up to a
          minute.
        </p>
      )}
    </div>
  );
}
