import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { getProductPath } from "@/lib/catalogue-paths";
import { getSiteChrome } from "@/lib/site-chrome";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { comparisonKind } from "@/components/comparison/category";
import { ComparisonBoard } from "@/components/comparison/ComparisonBoard";

export const dynamic = "force-dynamic";

// Each listing opens the same tool with a different starting selection.
export const metadata: Metadata = {
  title: "Compare PC hardware",
  description: "Compare processor or graphics card specifications and performance at GameX.",
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

type Props = { params: Promise<{ productId: string }> };

export default async function CompareProduct({ params }: Props) {
  const { productId } = await params;
  const rows = await db
    .select({
      id: products.id,
      name: products.name,
      slug: products.slug,
      category: products.category,
      image: products.image,
    })
    .from(products)
    .where(
      and(eq(products.isVisible, true), inArray(products.category, ["processors", "graphics-cards"])),
    );

  const current = rows.find((row) => row.slug === productId);
  if (!current) notFound();
  const kind = comparisonKind("/category/" + current.category);
  if (!kind) notFound();

  // Prefer the exact board variant the visitor opened over other listings
  // of the same GPU. Do not send prices, inventory or hidden products.
  const listings = [
    current,
    ...rows
      .filter((row) => row !== current && row.category === current.category && row.slug)
      .sort((a, b) => a.name.localeCompare(b.name)),
  ].map((row) => ({
    name: row.name,
    url: getProductPath(row),
    photo:
      kind === "gpu" && row.image?.startsWith("https://res.cloudinary.com/rgwaztmm/image/upload/")
        ? row.image
        : "",
  }));

  const chrome = await getSiteChrome();
  return (
    <>
      <Navbar settings={chrome.navbar} links={chrome.navLinks} categories={chrome.categories} />
      <ComparisonBoard key={productId} kind={kind} listings={listings} />
      <Footer
        categories={chrome.categories}
        content={chrome.footer}
        links={chrome.footerLinks}
        socialLinks={chrome.footerSocialLinks}
      />
    </>
  );
}
