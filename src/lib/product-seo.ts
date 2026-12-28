export type ProductSeo = {
  useExcerpt: boolean;
  title: string;
  description: string;
  focusKeyword: string;
  tags: string[];
  coverAlt: string;
  galleryAlt: Record<string, string>;
};

export function parseSeo(form: FormData, fail: (message: string) => never) {
  const field = (key: string, max: number) => {
    const value = String(form.get(key) ?? "").trim().replace(/\s+/g, " ");
    if (value.length > max) fail("SEO field too long: " + key);
    return value;
  };
  const slug = field("seoSlug", 120).normalize("NFKC").toLowerCase();
  if (slug && !/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(slug))
    fail("Use letters, numbers and single hyphens for the URL slug.");
  if (!form.has("productId") && slug.length > 100) fail("New URL slugs must be at most 100 characters.");
  const tags = field("seoTags", 500).split(",").map(t => t.trim()).filter(Boolean);
  const seo: ProductSeo = {
    useExcerpt: form.has("seoExcerpt"),
    title: field("seoTitle", 150),
    description: field("seoDescription", 320),
    focusKeyword: field("seoFocus", 150),
    tags: [...new Set(tags)],
    coverAlt: field("coverAlt", 250),
    galleryAlt: {},
  };
  return { seo, slug };
}

export function searchDescription(copy: string, fallback: string) {
  const clean = copy.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) return fallback;
  if (clean.length <= 160) return clean;
  const excerpt = Array.from(clean).slice(0, 157).join("");
  return (excerpt.replace(/\s+\S*$/, "").trim() || excerpt) + "…";
}


// Distinguish the separate new and used generic-memory listings without
// changing their permanent URLs or the product names stored by the editor.
export function productPageName(product: { name: string; category: string; tag: string }, brand?: string) {
  const name = product.name;
  if (product.category !== "ram" || !/^\d+\s*GB\s+DDR4\s+3200\s*MHz\s+Desktop RAM\b/i.test(name)) return name;
  const tag = product.tag.trim().toLowerCase();
  const condition = tag === "new" ? "New" : tag === "used" ? "Used" : "";
  return [condition, brand, name].filter(Boolean).join(" ");
}
