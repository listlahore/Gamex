// Resolve the actual board/processor, not the brand or promotional suffix.
// Never replace an unknown product with an unrelated benchmark.
function normalize(name) {
  return name
    .toLowerCase()
    .replace(/[™®©]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function processorFor(name, models) {
  const label = " " + normalize(name) + " ";
  return models.find((r) => label.includes(" " + normalize(r.name) + " "));
}

export function graphicsFor(name, models) {
  const title = normalize(name);
  if (/\b(?:laptop|mobile|notebook)\b/.test(title)) return [];
  // A few shop listings explicitly offer either variant. Present both
  // choices side-by-side, even when the listing uses just "1660 Super/Ti".
  if (/\b1660 *super (?:or )?ti\b/.test(title)) {
    return ["gtx-1660-super", "gtx-1660-ti"]
      .map((id) => models.find((r) => r.slug === id))
      .filter(Boolean);
  }
  const model = title.match(
    /\b((?:rtx|gtx|rx) *\d{3,4}(?: *(?:ti *super|super|xtx|xt|ti|gre))?|arc [ab]\d{3})\b/,
  );
  if (!model) return [];
  const capacity = title.match(/\b(\d{1,2}) *g(?:b)?\b/);
  const key = (s) => s.replace(/ /g, "");
  const matches = models.filter((r) => {
    if (r.form !== "Desktop" || (capacity && Number(capacity[1]) !== r.memory)) return false;
    const series = normalize(r.name)
      .replace(/^(?:geforce|radeon|intel) /, "")
      .replace(/ \d+ *gb$/, "");
    return key(series) === key(model[1]);
  });
  return matches.length === 1 ? matches : [];
}

// A useful, changeable second choice on first visit. Reset returns to this
// product instead of a global default. Selection never depends on price.
const pairings = {
  "Core i5-6500": "Ryzen 5 2600",
  "Ryzen 5 2600": "Ryzen 5 3600",
  "Ryzen 5 2600X": "Ryzen 5 3600",
  "Ryzen 5 3600": "Ryzen 5 5600",
  "Ryzen 5 5600": "Ryzen 5 5600X",
  "Ryzen 5 5600X": "Ryzen 5 5600",
  "Ryzen 7 5700X": "Ryzen 5 5600X",
  "Ryzen 9 3900X": "Ryzen 7 5700X",
  "gtx-1660-ti": "gtx-1660-super",
  "gtx-1660-super": "gtx-1660-ti",
  "geforce-rtx-2060": "geforce-rtx-2070",
  "geforce-rtx-2070": "rtx-3060",
  "rtx-3060": "rtx-3060-ti",
  "rtx-3060-ti": "rtx-3070",
  "rtx-3070": "rtx-3060-ti",
  "rtx-3070-ti": "rtx-3070",
  "rtx-3080": "rtx-3070-ti",
  "rtx-4060-ti-16gb": "rtx-3070",
  "rtx-4070": "radeon-rx-7800-xt",
  "rtx-4070-ti-super": "rtx-4070",
  "radeon-rx-7700-xt": "radeon-rx-7800-xt",
  "radeon-rx-7800-xt": "rtx-4070",
  "radeon-rx-9070-xt": "rtx-5070-ti",
};

export function comparisonPair(current, models, alternatives) {
  const [first, other] = current;
  if (!first) return [];
  const id = (r) => r.slug || r.name;
  const second =
    other || models.find((r) => id(r) === pairings[id(first)]) || alternatives.find((r) => r !== first);
  return [first, second];
}
