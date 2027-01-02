import type { ComparisonKind, Listing } from "./category";

export function load(kind: ComparisonKind): Promise<{
  mount: (root: ShadowRoot, listings: Listing[]) => void;
}>;
