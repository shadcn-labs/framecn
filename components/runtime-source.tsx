"use client";

import { useEffect, useState } from "react";

import { CopyButton } from "@/components/copy-button";
import { Frame, FrameContent, FrameHeader } from "@/components/ui/frame";

export const RuntimeSource = ({ name }: { name: string }) => {
  const [result, setResult] = useState<{
    name: string;
    code?: string;
    error?: string;
  }>();
  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await fetch(
          `/api/components/${encodeURIComponent(name)}`,
          {
            signal: controller.signal,
          }
        );
        if (!response.ok) {
          const body = await response.json();
          throw new Error(body.error ?? "Source is unavailable.");
        }
        const code = await response.text();
        if (!controller.signal.aborted) setResult({ name, code });
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({
            name,
            error:
              error instanceof Error ? error.message : "Source is unavailable.",
          });
        }
      }
    };
    void load();
    return () => controller.abort();
  }, [name]);

  if (result?.name !== name)
    return (
      <p className="text-muted-foreground mt-6 text-xs">Loading source…</p>
    );
  if (result.error)
    return (
      <p role="alert" className="mt-6 text-sm">
        {result.error}
      </p>
    );
  return (
    <Frame className="mt-6">
      <FrameHeader>
        {name}
        <CopyButton
          value={result.code ?? ""}
          tooltip="Copy source"
          className="static ml-auto size-7 bg-transparent"
        />
      </FrameHeader>
      <FrameContent>
        <pre className="max-h-96 overflow-auto p-3 text-xs">
          <code>{result.code}</code>
        </pre>
      </FrameContent>
    </Frame>
  );
};
