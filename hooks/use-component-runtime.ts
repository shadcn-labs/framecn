import { useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";

import { useMounted } from "@/hooks/use-mounted";
import {
  COMPONENT_RUNTIMES,
  DEFAULT_COMPONENT_RUNTIME,
} from "@/lib/component-runtime";
import type { ComponentRuntime } from "@/lib/component-runtime";

const runtimeAtom = atomWithStorage<ComponentRuntime>(
  "component-runtime",
  DEFAULT_COMPONENT_RUNTIME
);

export const useComponentRuntime = () => {
  const [runtime, setRuntime] = useAtom(runtimeAtom);
  const mounted = useMounted();
  const valid = COMPONENT_RUNTIMES.some((entry) => entry.id === runtime);
  return [
    mounted && valid ? runtime : DEFAULT_COMPONENT_RUNTIME,
    setRuntime,
  ] as const;
};
