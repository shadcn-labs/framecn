import "server-only";
import { z } from "zod";

import { SITE } from "@/constants/site";

const UPSTREAM_REF = "main";
const UPSTREAM_NAMESPACE = "@framecn-pro/";
const itemNameSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u);
const itemTypeSchema = z.enum(["registry:component", "registry:lib"]);
const relativePathSchema = z
  .string()
  .refine((path) =>
    path
      .split("/")
      .every((part) => part !== "." && part !== ".." && /^[\w.-]+$/u.test(part))
  );
const registryItemSchema = z.object({
  $schema: z.literal("https://ui.shadcn.com/schema/registry-item.json"),
  name: itemNameSchema,
  type: itemTypeSchema,
  title: z.string().optional(),
  description: z.string().optional(),
  dependencies: z.array(z.string()).optional(),
  registryDependencies: z
    .array(
      z
        .string()
        .refine(
          (dependency) =>
            !dependency.startsWith(UPSTREAM_NAMESPACE) ||
            itemNameSchema.safeParse(
              dependency.slice(UPSTREAM_NAMESPACE.length)
            ).success
        )
    )
    .optional(),
  files: z
    .array(
      z.object({
        path: relativePathSchema.refine(
          (path) =>
            path.startsWith("registry/bases/editframe/") ||
            path.startsWith("registry/runtimes/editframe/") ||
            path.startsWith("registry/runtimes/remotion/") ||
            path.startsWith("registry/runtimes/hyperframes/")
        ),
        target: relativePathSchema
          .refine((path) => path.startsWith("components/framecn/"))
          .optional(),
        type: itemTypeSchema,
        content: z.string(),
      })
    )
    .min(1),
});

export class ProRegistryError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = "ProRegistryError";
  }
}

export interface ProRegistryItem {
  $schema: "https://ui.shadcn.com/schema/registry-item.json";
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: { path: string; type: string; target?: string; content: string }[];
}

export const getProRegistryItem = async (
  name: string
): Promise<ProRegistryItem> => {
  if (!itemNameSchema.safeParse(name).success) {
    throw new ProRegistryError("Component not found.", 404);
  }
  const token = process.env.FRAMECN_PRO_GITHUB_TOKEN;
  if (!token) {
    throw new ProRegistryError("Pro source is not configured.", 503);
  }

  try {
    // Built items include the framework-specific dependency graph and embedded
    // source. Never resolve caller-controlled paths in the private repository.
    const response = await fetch(
      `https://api.github.com/repos/shadcn-labs/framecn-pro/contents/public/r/${encodeURIComponent(name)}.json?ref=${encodeURIComponent(UPSTREAM_REF)}`,
      {
        cache: "no-store",
        headers: {
          Accept: "application/vnd.github.raw+json",
          Authorization: `Bearer ${token}`,
          "X-GitHub-Api-Version": "2022-11-28",
        },
        redirect: "error",
      }
    );
    if (!response.ok) {
      throw new ProRegistryError(
        response.status === 404
          ? "Component source is unavailable."
          : "Pro source is temporarily unavailable.",
        response.status === 404 ? 404 : 502
      );
    }
    const item = registryItemSchema.parse(await response.json());
    if (item.name !== name) {
      throw new ProRegistryError("Pro source is temporarily unavailable.", 502);
    }
    // Only private-registry references change namespace. External registries
    // and shadcn/ui's bare dependency names retain their upstream meaning.
    return {
      ...item,
      registryDependencies: item.registryDependencies?.map((dependency) =>
        dependency.startsWith(UPSTREAM_NAMESPACE)
          ? `${SITE.REGISTRY}/${dependency.slice(UPSTREAM_NAMESPACE.length)}`
          : dependency
      ),
    };
  } catch (error) {
    if (error instanceof ProRegistryError) {
      throw error;
    }
    throw new ProRegistryError("Pro source is temporarily unavailable.", 502);
  }
};

export const getProComponentSource = async (name: string): Promise<string> => {
  const visited = new Set<string>();
  const files = new Map<string, ProRegistryItem["files"][number]>();
  const packages = new Set<string>();
  const externalRegistryItems = new Set<string>();
  const collect = async (itemName: string) => {
    if (visited.has(itemName)) {
      return;
    }
    visited.add(itemName);
    const item = await getProRegistryItem(itemName);
    for (const dependency of item.dependencies ?? []) {
      packages.add(dependency);
    }
    for (const file of item.files) {
      if (!files.has(file.path)) {
        files.set(file.path, file);
      }
    }
    for (const dependency of item.registryDependencies ?? []) {
      if (dependency.startsWith(`${SITE.REGISTRY}/`)) {
        await collect(dependency.slice(SITE.REGISTRY.length + 1));
      } else {
        externalRegistryItems.add(dependency);
      }
    }
  };
  await collect(name);
  const sourceFiles = [...files.values()];
  const setup = [
    packages.size ? `// npm install ${[...packages].join(" ")}` : "",
    externalRegistryItems.size
      ? `// npx shadcn@latest add ${[...externalRegistryItems].join(" ")}`
      : "",
  ].filter(Boolean);
  return [
    ...setup,
    ...sourceFiles.map(
      (file) => `// ${file.target ?? file.path}\n${file.content}`
    ),
  ].join("\n\n");
};
