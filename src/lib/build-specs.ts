import { getStockStatus, isStockLine, STOCK_OPTIONS } from "@/lib/gamex-commerce";
import { parseWarrantySpec, withWarranty } from "@/lib/product-warranty";

// Keep the existing text[] format, but manage these values outside the parts list.
export function buildParts(specs: readonly string[]) {
  return specs.filter(line => !isStockLine(line) && !parseWarrantySpec(line));
}

export function parseBuildSpecs(
  form: FormData,
  fail: (message: string) => never,
  previous: readonly string[] = [],
) {
  const lines = String(form.get("specs") ?? "").split("\n").map(s => s.trim()).filter(Boolean);
  const parts = buildParts(lines);
  if (!parts.length) fail("Add at least one build specification.");

  // A blank choice clears availability. An older form without this control
  // must not clear a saved status simply by editing the list of components.
  const stock = form.has("stockStatus")
    ? form.get("stockStatus")
    : getStockStatus(previous) ?? getStockStatus(lines) ?? "";
  if (typeof stock !== "string" || (stock && !Object.hasOwn(STOCK_OPTIONS, stock))) {
    fail("Choose a valid stock status.");
  }
  if (stock) parts.push("Availability: " + stock);
  return withWarranty(parts, form, fail, previous);
}
