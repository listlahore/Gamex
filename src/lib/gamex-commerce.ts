export const POLICY_PATH = "/delivery-and-returns";
export const POLICY_URL = "https://gamex.pk" + POLICY_PATH;
export const RETURN_DAYS = 7;
export const DELIVERY_DAYS = "3–4 days";

// Destination-dependent rates and handling/transit breakdown are not known.
// Do not publish invented shipping rates or an unconditional return window.
export const merchantReturnPolicy = {
  "@type": "MerchantReturnPolicy",
  merchantReturnLink: POLICY_URL,
};

export const shippingService = {
  "@type": "ShippingService",
  name: "GameX Pakistan delivery",
  description: "Delivery across Pakistan, normally within 3–4 days. Charges depend on the destination and are confirmed before ordering.",
  shippingConditions: {
    "@type": "ShippingConditions",
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: "PK",
    },
  },
};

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
    ...(stock ? { availability: "https://schema.org/" + STOCK_OPTIONS[stock] } : {}),
    ...(condition === "new" || condition === "used"
      ? { itemCondition: "https://schema.org/" + (condition === "new" ? "NewCondition" : "UsedCondition") }
      : {}),
  };
}
