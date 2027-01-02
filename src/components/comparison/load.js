// Each board includes its own licensed data snapshot. Load only the
// requested type, and only after the visitor opens the comparison.
export function load(kind) {
  return kind === "cpu" ? import("./cpu") : import("./gpu");
}
