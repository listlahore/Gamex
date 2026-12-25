type BuildInfo = { name: string; role: string; specs: readonly string[] };

export function buildComponent(specs: readonly string[], component: "cpu" | "gpu") {
  const prefix = component === "cpu"
    ? /^\s*(?:cpu|processor)\s*:\s*/i
    : /^\s*(?:gpu|graphics card)\s*:\s*/i;
  const text = specs.find(line => prefix.test(line))
    ?.replace(prefix, "").replace(/\s*\((?:new|used)\)\s*$/i, "").trim();
  return text?.replace(/^ci5 6th generation$/i, "Core i5 6th Gen");
}

// A budget label can recur and even fall below the current starting price.
// Use the actual CPU for those names and preserve custom model names.
export function buildLabel(build: BuildInfo) {
  const name = build.name.trim().replace(/\s+/g, " ").replace(/\bgaming pc\b/i, "Gaming PC");
  if (!/^gaming pc(?: build)?(?: under (?:rs\.? ?|pkr ?)?[\d,]+)?$/i.test(name)) return name;
  const cpu = buildComponent(build.specs, "cpu");
  const base = name.replace(/ under .+$/i, "");
  return cpu ? base + " with " + cpu : [base, build.role.trim()].filter(Boolean).join(" | ");
}

export function displayBuild<T extends BuildInfo>(build: T) {
  return { ...build, name: buildLabel(build) };
}
