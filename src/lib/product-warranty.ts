// Store one readable line with the other product specs, just like Availability.
// Existing products without this line have no confirmed warranty information.
export const WARRANTY_TYPES = [
  "Checking Warranty", "GameX Warranty", "International Warranty", "Official Warranty",
] as const;
export const NO_WARRANTY = "No Warranty";
export const ASK_WARRANTY = "Contact GameX for Warranty";
export const WARRANTY_PRESETS = [
  "7 Days", "15 Days", "1 Month", "3 Months", "6 Months", "1 Year", "2 Years", "3 Years",
] as const;
export const WARRANTY_UNITS = ["Day", "Month", "Year"] as const;
export const CUSTOM_DURATION = "Custom Duration";
const PREFIX = "Warranty: ";

export function durationLabel(amount: string, unit: string) {
  if (!/^[1-9]\d{0,3}$/.test(amount) || !WARRANTY_UNITS.some(u => u === unit)) return "";
  return amount + " " + unit + (amount === "1" ? "" : "s");
}

// Recognize only the exact lines produced by the controls. Leave unrelated
// free-form specifications intact when opening an older listing for editing.
export function parseWarrantySpec(line: string) {
  if (!line.startsWith(PREFIX)) return;
  const label = line.slice(PREFIX.length);
  if (label === NO_WARRANTY) {
    return { label, type: NO_WARRANTY, duration: "", amount: "", unit: "" };
  }
  const [amount, plural, ...rest] = label.split(" ");
  const type = rest.join(" ");
  if (!WARRANTY_TYPES.some(t => t === type)) return;
  const unit = plural.replace(/s$/, "");
  const duration = durationLabel(amount, unit);
  if (duration && label === duration + " " + type) {
    return { label, type, duration, amount, unit };
  }
}

export function getWarranty(specs: readonly string[]) {
  const entries = specs.map(parseWarrantySpec).filter(entry => entry !== undefined);
  return entries.length === 1 ? entries[0] : undefined;
}

export function withWarranty(
  specs: string[],
  form: FormData,
  fail: (message: string) => never,
  previous: readonly string[] = [],
) {
  const lines = specs.filter(line => !parseWarrantySpec(line));
  // An explicit blank resets to "ask GameX". Older forms may omit the control.
  if (!form.has("warrantyType")) {
    return [...lines, ...previous.filter(line => parseWarrantySpec(line))];
  }
  const type = form.get("warrantyType");
  if (type === "") return lines;
  if (type === NO_WARRANTY) return [...lines, PREFIX + NO_WARRANTY];
  if (!WARRANTY_TYPES.some(t => t === type)) fail("Select a valid warranty type.");

  const choice = form.get("warrantyDuration");
  const duration = choice === CUSTOM_DURATION
    ? durationLabel(String(form.get("warrantyAmount")), String(form.get("warrantyUnit")))
    : WARRANTY_PRESETS.find(preset => preset === choice);
  if (!duration) fail("Choose a warranty duration or enter a positive whole number and unit.");
  return [...lines, PREFIX + duration + " " + type];
}
