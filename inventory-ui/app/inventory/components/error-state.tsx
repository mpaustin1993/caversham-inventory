"use client";

import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex h-48 flex-col items-center justify-center gap-3 rounded-md border px-4"
    >
      <CircleAlert className="size-6 text-destructive" />
      <p className="text-sm font-medium">Couldn&apos;t load inventory</p>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}
