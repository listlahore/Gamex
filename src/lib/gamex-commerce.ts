export const POLICY_PATH = "/delivery-and-returns";
export const POLICY_URL = "https://gamex.pk" + POLICY_PATH;
export const RETURN_DAYS = 7;
export const DISPATCH_TEXT = "We dispatch confirmed orders the same day.";
const MIN_DAYS = 3;
const MAX_DAYS = 4;
export const DELIVERY_DAYS = `${MIN_DAYS}–${MAX_DAYS} days`;
export const MIN_DELIVERY_PKR = 500;

// One source for the public policy, the product page and each Google offer.
// A ceiling equal to the minimum is an exact charge.
export const DELIVERY_RATES = {
  cpu: { label: "Processors (CPUs)", max: 500 },
  ram: { label: "RAM", max: 500 },
  nvme: { label: "NVMe SSDs", max: 500 },
  motherboard: { label: "Motherboards", max: 1000 },
  cooler: { label: "CPU coolers", max: 1000 },
  gpu: { label: "Graphics cards", max: 1500 },
  psu: { label: "Power supplies", max: 1500 },
  case: { label: "Gaming cases", max: 1500 },
  monitor: { label: "Monitors (23.8–27 inches)", max: 3000 },
  pc: { label: "Complete gaming PCs", max: 4000 },
} as const;

export function productDeliveryLimit(category: string, name: string): number | undefined {
  switch (category) {
    case "processors": return DELIVERY_RATES.cpu.max;
    case "ram": return DELIVERY_RATES.ram.max;
    case "storage": return /\bnvme\b/i.test(name) ? DELIVERY_RATES.nvme.max : undefined;
    case "motherboard": return DELIVERY_RATES.motherboard.max;
    case "graphics-cards": return DELIVERY_RATES.gpu.max;
    case "power-supply": return DELIVERY_RATES.psu.max;
    case "case": return DELIVERY_RATES.case.max;
    case "cpu-coolers": return DELIVERY_RATES.cooler.max;
    case "gaming-monitor": {
      // The 24-inch class includes 23.8-inch panels. Do not quote larger
      // screens or infer a size from a model code or refresh rate.
      const inches = name.match(/(?:^|\s)(\d{2}(?:\.\d+)?)\s*(?:[-‑–]?\s*(?:inch(?:es)?|in)\b|["″”])/i);
      const size = Number(inches?.[1]);
      return size >= 23.8 && size <= 27 ? DELIVERY_RATES.monitor.max : undefined;
    }
    case "accessories":
      // The accessories category also contains controllers, covers and case fans.
      if (/\b(?:cover|bracket|mount|controller|replacement|adapter|kit)\b/i.test(name)) return;
      if (/\bcpu\s+(?:(?:air|liquid|water)\s+)?cooler\b|\bfrozn\s+a\d+\b|\bthermalright frozen infinity 360\b/i.test(name)) {
        return DELIVERY_RATES.cooler.max;
      }
  }
}

const pakistan = { "@type": "DefinedRegion", addressCountry: "PK" };

export function offerShippingFields(limit: number | undefined) {
  // A minimum alone isn't a fixed charge. Leave unpriced routes on quotation.
  if (limit === undefined || !Number.isSafeInteger(limit) || limit < MIN_DELIVERY_PKR) return {};
  return {
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingDestination: pakistan,
      shippingRate: {
        "@type": "MonetaryAmount",
        currency: "PKR",
        ...(limit === MIN_DELIVERY_PKR
          ? { value: limit }
          : { minValue: MIN_DELIVERY_PKR, maxValue: limit }),
      },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 0,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: MIN_DAYS,
          maxValue: MAX_DAYS,
          unitCode: "DAY",
        },
      },
    },
  };
}

// The seven-day period applies only to faulty goods. Keep the condition and
// defect-specific fees alongside the public wording, with no blanket free return.
export const merchantReturnPolicy = {
  "@type": "MerchantReturnPolicy",
  "@id": POLICY_URL + "#returns",
  applicableCountry: "PK",
  name: "Returns for faulty products only",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: RETURN_DAYS,
  merchantReturnLink: POLICY_URL,
  description: `Only faulty products reported within ${RETURN_DAYS} days of delivery qualify. GameX pays return shipping. Change-of-mind returns are excluded.`,
  itemDefectReturnFees: "https://schema.org/FreeReturn",
};

// Charges are quoted per destination. Never use a zero rate as a placeholder.
export const shippingService = {
  "@type": "ShippingService",
  name: "GameX Pakistan delivery",
  url: POLICY_URL,
  fulfillmentType: "https://schema.org/FulfillmentTypeDelivery",
  description: `Delivery across Pakistan normally takes ${DELIVERY_DAYS}. Charges start at Rs. ${MIN_DELIVERY_PKR} and depend on the product and destination.`,
  shippingConditions: {
    "@type": "ShippingConditions",
    shippingDestination: pakistan,
  },
};

const BRAND_LINE = /^\s*[-•]?\s*brand\s*[:–—]\s*/i;

export function isBrandLine(spec: string) {
  return BRAND_LINE.test(spec);
}

// Use a single explicit Brand line first. Match only clearly branded product names
// or established product series. Never turn the shop name into a default brand.
export function getProductBrand(name: string, specs: readonly string[], title?: string): string | undefined {
  const explicit = specs.filter(isBrandLine);
  if (explicit.length > 0) {
    if (explicit.length !== 1) return;
    const value = explicit[0].replace(BRAND_LINE, "").trim();
    if (!value || value.length > 80 || /^(?:unknown|unbranded|generic|mixed(?: brands?)?|various(?: brands?)?|assorted(?: brands?)?|n\/?a|none|oem|-+)$/i.test(value)) return;
    return value;
  }

  const label = name.replace(/[™®]/g, "").trim().replace(/\s+/g, " ");
  // Match full retail model names only. A chipset alone does not identify a board partner.
  if (/^GeForce RTX (?:3070(?: Ti)? GAMING OC 8G|3080 GAMING OC 10G|4060 Ti GAMING OC 16G|4070 GAMING OC 12G|4070 Ti SUPER GAMING OC 16G)$/i.test(label)) return "Gigabyte";
  if (/^Radeon RX (?:7700 XT GAMING OC 12G|7800 XT GAMING OC 16G|9070 XT GAMING OC 16G)$/i.test(label)) return "Gigabyte";
  if (/^Sonic[ -]C(?:05|19) (?:Black|White)$/i.test(label)) return "Sonic";
  if (/^TUF B450M-PRO GAMING$/i.test(label)) return "ASUS";
  if (/^(?:B450M|(?:GTX|RTX) \d+(?:ti)?)\b/i.test(label)) {
    const partners = ["MSI", "Gigabyte", "ASUS"].filter((brand) =>
      label.toLowerCase().split(" ").includes(brand.toLowerCase())
    );
    if (partners.length === 1) return partners[0];
  }
  if (/^FROZN\s+A(?:620\s+(?:SLK|PRO SE)|410\s+TD)\b/i.test(label)) return "ID-COOLING";
  if (/^Ryzen\s+[3579]\s+\d/i.test(label)) return "AMD";
  if (/^Core\s+i[3579]\b/i.test(label)) return "Intel";
  // Match an editor-supplied memory brand only for the corresponding capacity.
  const size = label.match(/^(8|16)GB DDR4 3200MHz Desktop RAM\b/i)?.[1];
  if (size && title?.match(/^Crucial (8|16)GB DDR4 3200MHz RAM\b/i)?.[1] === size) return "Crucial";
  const namedBrands = ["Thermalright", "ASUS", "MSI", "Gigabyte", "ID-COOLING", "Crucial", "AMD", "Intel", "GameX", "Corsair", "Kingston"];
  const firstWord = label.split(/\s+/)[0].toLowerCase();
  return namedBrands.find((brand) => brand.toLowerCase() === firstWord);
}

export const STOCK_OPTIONS = {
  "In stock": "InStock",
  "Out of stock": "OutOfStock",
  "Pre-order": "PreOrder",
  "Backorder": "BackOrder",
} as const;

export type StockStatus = keyof typeof STOCK_OPTIONS;

export function isStockLine(spec: string): boolean {
  return /^\s*availability\s*:/i.test(spec);
}

export function getStockStatus(specs: readonly string[]): StockStatus | undefined {
  const lines = specs.filter(isStockLine);
  if (lines.length !== 1) return undefined;
  const value = lines[0].split(":").slice(1).join(":").trim().toLowerCase();
  return (Object.keys(STOCK_OPTIONS) as StockStatus[]).find(
    (status) => status.toLowerCase() === value
  );
}

export function stockOfferFields(specs: readonly string[], badge: string) {
  const stock = getStockStatus(specs);
  const condition = badge.trim().toLowerCase();
  return {
    hasMerchantReturnPolicy: merchantReturnPolicy,
    ...(stock ? { availability: "https://schema.org/" + STOCK_OPTIONS[stock] } : {}),
    ...(condition === "new" || condition === "used"
      ? { itemCondition: "https://schema.org/" + (condition === "new" ? "NewCondition" : "UsedCondition") }
      : {}),
  };
}
