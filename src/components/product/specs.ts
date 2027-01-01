// Keep the complete seller-supplied text for the Specifications tab. Only use
// recognisable, short values in the at-a-glance row, never inferred defaults.
export function readSpec(line: string) {
  const text = line.replace(/^\s*(?:[-•]+|\d+[.)])\s+/, "").trim();
  const pair = text.match(/^([^:]{1,48}?)(?:\s*:\s*|\s+[–—-]\s+)(.+)$/);
  return pair ? { label: pair[1].trim(), value: pair[2].trim() } : { label: "", value: text };
}

type Field = ReturnType<typeof readSpec>;
type Highlight = Field & { icon: "memory" | "clock" | "chip" | "display" | "power" | "cooling" | "detail" };

export function highlights(fields: Field[]) {
  const result: Highlight[] = [];
  const used = new Set<Field>();
  function add(field: Field, label: string, value: string, icon: Highlight["icon"]) {
    if (result.length === 3 || !value || value.length > 28 || result.some(h => h.label.toLowerCase() === label.toLowerCase())) return;
    result.push({ label, value, icon });
    used.add(field);
  }
  function pick(pattern: RegExp, icon: Highlight["icon"], label?: string) {
    const field = fields.find(f => !used.has(f) && pattern.test(f.label));
    if (field) add(field, label ?? field.label, field.value, icon);
  }
  function extract(key: RegExp, match: RegExp, label: string, icon: Highlight["icon"]) {
    const field = fields.find(f => key.test(f.label) && match.test(f.value));
    const value = field?.value.match(match)?.[0];
    if (field && value) add(field, label, value, icon);
  }

  pick(/^((?:storage|memory) )?capacity$/i, "memory", "Capacity");
  pick(/^speed$/i, "clock");
  if (fields.some(f => /capacity/i.test(f.label))) pick(/^memory speed$/i, "clock");
  pick(/^memory type$/i, "chip");
  pick(/^cores\s*[/&]\s*threads$/i, "chip", "Cores / threads");
  pick(/^video memory$/i, "memory", "Video memory");
  pick(/^memory$/i, "memory");
  pick(/^boost clock$/i, "clock", "Boost clock");
  pick(/^(max boost|core) clock$/i, "clock");
  pick(/^cuda cores$/i, "chip", "CUDA cores");
  pick(/^stream processors$/i, "chip", "Stream processors");
  pick(/^socket$/i, "chip");
  pick(/^(memory interface|interface)$/i, "detail");
  pick(/^(power output|power rating)$/i, "power");

  extract(/^display$/i, /\d+(?:\.\d+)?[- ]inch\b/i, "Screen size", "display");
  extract(/^display$/i, /\d{3,4}\s*[x×]\s*\d{3,4}/i, "Resolution", "detail");
  extract(/^(performance|refresh rate)$/i, /(?:up to )?\d+\s*Hz(?: OC)?/i, "Refresh rate", "clock");
  extract(/^socket & chipset$/i, /\b(?:AM[45]|LGA\s*\d{3,4})\b/i, "Socket", "chip");
  extract(/^socket & chipset$/i, /\b[ABHXZ]\d{3}[A-Z]?\b/i, "Chipset", "detail");
  extract(/^memory$/i, /\bDDR[345]\b/i, "Memory", "memory");
  extract(/^cooling capacity$/i, /\d+\s*W TDP/i, "Cooling capacity", "power");
  extract(/^heat pipes$/i, /\d+\s*×\s*\d+mm/i, "Heat pipes", "cooling");
  extract(/^radiator$/i, /\d+mm/i, "Radiator", "cooling");
  extract(/^fans?$/i, /(?:dual |\d+\s*×\s*)?\d+mm/i, "Fans", "cooling");
  extract(/^airflow & noise$/i, /[\d.]+ CFM/i, "Airflow", "detail");
  extract(/^$/i, /\b\d+ × \d+mm(?= pre-installed)/i, "Included fans", "cooling");
  extract(/^$/i, /tempered glass/i, "Side panel", "detail");
  extract(/^$/i, /ARGB lighting|ARGB fans/i, "Lighting", "power");
  extract(/^$/i, /\d+mm AIO/i, "Cooling support", "cooling");
  pick(/^(fans?|fan size|fan speed|cooling fan|radiator|heat ?pipes)$/i, "cooling");
  pick(/^(memory speed|tdp|form factor|lighting|power interface)$/i, "detail");

  for (const f of fields) {
    if (!used.has(f) && f.label && f.label.length <= 19 && !/^brand$/i.test(f.label)) {
      add(f, f.label, f.value, "detail");
    }
  }
  if (result.length < 3) pick(/^brand$/i, "detail");
  return result;
}
