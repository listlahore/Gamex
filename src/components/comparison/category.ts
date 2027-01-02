// Only individual processor and graphics-card listings support this tool.
export function comparisonKind(categoryHref: string) {
  if (categoryHref === "/category/processors") return "cpu";
  if (categoryHref === "/category/graphics-cards") return "gpu";
  return null;
}

export type ComparisonKind = NonNullable<ReturnType<typeof comparisonKind>>;

export type Listing = {
  name: string;
  url: string;
  photo: string;
};
