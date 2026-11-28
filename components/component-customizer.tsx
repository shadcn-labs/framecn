"use client";

import { useTheme } from "next-themes";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import type { ControlConfig } from "@/lib/customizer-config";
import { cn } from "@/lib/utils";

interface ComponentCustomizerProps {
  controls: ControlConfig;
  values: Record<string, unknown>;
  onChange: (key: string, value: unknown) => void;
  className?: string;
}

export const ComponentCustomizer = ({
  controls,
  values,
  onChange,
  className,
}: ComponentCustomizerProps) => {
  const { resolvedTheme } = useTheme();
  const mode = resolvedTheme === "dark" ? "dark" : "light";
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {Object.entries(controls).map(([key, ctrl]) => {
        const id = `ctrl-${key}`;
        const rawColor = values[key] ?? ctrl.default;
        const color =
          typeof rawColor === "object" &&
          rawColor !== null &&
          "light" in rawColor &&
          typeof rawColor.light === "string" &&
          "dark" in rawColor &&
          typeof rawColor.dark === "string"
            ? mode === "dark"
              ? rawColor.dark
              : rawColor.light
            : typeof rawColor === "string"
              ? rawColor
              : "";
        return (
          <div key={key} className="flex flex-col gap-2 justify-center">
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor={id}
                className="text-xs font-medium text-muted-foreground"
              >
                {ctrl.label}
              </Label>
              {ctrl.type === "number" && (
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {values[key] as number}
                </span>
              )}
            </div>

            {ctrl.type === "text" && (
              <Input
                id={id}
                type="text"
                value={values[key] as string}
                onChange={(e) => onChange(key, e.target.value)}
              />
            )}

            {ctrl.type === "number" && (
              <Slider
                id={id}
                min={ctrl.min}
                max={ctrl.max}
                step={ctrl.step}
                value={values[key] as number}
                onValueChange={(v) =>
                  onChange(key, Array.isArray(v) ? (v[0] as number) : v)
                }
              />
            )}

            {ctrl.type === "color" && (
              <div className="flex items-center gap-2">
                <input
                  id={id}
                  type="color"
                  value={color}
                  onChange={(e) => onChange(key, e.target.value)}
                  className="size-9 shrink-0 cursor-pointer rounded-md border bg-transparent p-0.5"
                />
                <Input
                  type="text"
                  aria-label={`${ctrl.label} hex value`}
                  value={color}
                  onChange={(e) => onChange(key, e.target.value)}
                  className="font-mono text-xs"
                />
              </div>
            )}

            {ctrl.type === "select" && (
              <NativeSelect
                id={id}
                value={values[key] as string}
                onChange={(e) => onChange(key, e.target.value)}
              >
                {ctrl.options.map((opt) => (
                  <NativeSelectOption key={opt} value={opt}>
                    {opt}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            )}

            {ctrl.type === "boolean" && (
              <Switch
                id={id}
                checked={values[key] as boolean}
                onCheckedChange={(checked) => onChange(key, checked)}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
