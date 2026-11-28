export const COMPONENT_RUNTIMES = [
  { id: "editframe", label: "Editframe" },
  { id: "remotion", label: "Remotion" },
  { id: "hyperframes", label: "HyperFrames" },
] as const;

export type ComponentRuntime = (typeof COMPONENT_RUNTIMES)[number]["id"];
export const DEFAULT_COMPONENT_RUNTIME: ComponentRuntime = "editframe";

export const runtimeItemName = (id: string, runtime: ComponentRuntime) =>
  runtime === "editframe" ? id : `${id}-${runtime}`;

export const parseRuntimeItemName = (name: string) => {
  for (const runtime of COMPONENT_RUNTIMES) {
    if (runtime.id !== "editframe" && name.endsWith(`-${runtime.id}`)) {
      return { id: name.slice(0, -runtime.id.length - 1), runtime: runtime.id };
    }
  }
  return { id: name, runtime: DEFAULT_COMPONENT_RUNTIME };
};
