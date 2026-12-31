import type { Metadata } from "next";
import Link from "next/link";
import { and, asc, eq, or } from "drizzle-orm";
import { ArrowLeft, PackageSearch } from "lucide-react";
import { notFound } from "next/navigation";

import { db } from "@/db";
import { catalogCategories, products } from "@/db/schema";
import {
  catalogSubcategories,
  productSubcategoryAssignments,
} from "@/db/catalog-extensions";
import Products from "@/components/Products";
import { getProductPath } from "@/lib/catalogue-paths";

const SITE_URL = "https://gamex.pk";

export const dynamic = "force-dynamic";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

async function getCategory(slug: string) {
  const rows = await db
    .select({
      id: catalogCategories.id,
      name: catalogCategories.name,
      slug: catalogCategories.slug,
      updatedAt: catalogCategories.updatedAt,
    })
    .from(catalogCategories)
    .where(
      and(
        eq(catalogCategories.slug, slug),
        eq(catalogCategories.isVisible, true),
        or(
          eq(catalogCategories.appliesTo, "product"),
          eq(catalogCategories.appliesTo, "both")
        )
      )
    )
    .limit(1);

  return rows[0] ?? null;
}

const categoryDetails = new Map<string, [string, string]>([
  ["gaming-monitor", ["Gaming Monitor Prices in Pakistan", "Compare gaming monitors by screen size, resolution and refresh rate. Check the maximum refresh rate over HDMI or DisplayPort before you choose."]],
  ["motherboard", ["Motherboard Prices in Pakistan", "Compare motherboard prices, CPU sockets, RAM slots and expansion options. Check that your processor and memory fit before you order."]],
  ["graphics-cards", ["Graphics Card Prices in Pakistan", "Compare GeForce and Radeon graphics cards by price, video memory and power requirements. Check the card length against your PC case."]],
  ["processors", ["Processor Prices in Pakistan", "Compare AMD Ryzen and Intel Core processor prices, core counts and clock speeds. Check your motherboard socket before upgrading."]],
  ["ram", ["Desktop RAM Prices in Pakistan", "Compare desktop memory by capacity, speed and price. Check the DDR generation and supported speeds of your motherboard before buying."]],
  ["storage", ["SSD and NVMe Prices in Pakistan", "Compare SSD prices by capacity and interface. Check your M.2 slot and the PCIe generation your motherboard supports before choosing an NVMe drive."]],
  ["case", ["Gaming PC Case Prices in Pakistan", "Compare gaming PC cases by price, airflow and size. Check motherboard support, graphics card clearance and CPU cooler height before ordering."]],
  ["power-supply", ["PC Power Supply Prices in Pakistan", "Compare PC power supplies by wattage, efficiency rating and price. Check the power connectors your graphics card needs."]],
  ["accessories", ["Gaming PC Accessories in Pakistan", "Compare prices and specifications for CPU coolers, fans, ARGB controllers and other PC accessories. Check connector and case compatibility."]],
]);

function categoryCopy(category: { slug: string, name: string }) {
  const entry = categoryDetails.get(category.slug);
  return {
    title: entry?.[0] ?? `${category.name} in Pakistan`,
    description: entry?.[1] ?? `Compare ${category.name} prices and specifications at GameX Pakistan. Contact GameX for help choosing compatible components.`,
  };
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    return {
      title: "Category Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { title, description } = categoryCopy(category);
  const canonical = `/category/${category.slug}`;

  return {
    title: { absolute: `${title} | GameX` },
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_PK",
      url: `${SITE_URL}${canonical}`,
      siteName: "GameX Pakistan",
      title: `${title} | GameX`,
      description,
      images: [
        {
          url: "/icon.png",
          width: 1417,
          height: 1110,
          alt: "GameX Pakistan",
        },
      ],
    },
    twitter: {
      card: "summary",
      title: `${title} | GameX`,
      description,
      images: ["/icon.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) notFound();

  const [
    categoryProducts,
    subcategoryRows,
    assignmentRows,
  ] = await Promise.all([
    db
      .select()
      .from(products)
      .where(
        and(
          eq(products.category, category.slug),
          eq(products.isVisible, true)
        )
      )
      .orderBy(
        asc(products.sortOrder),
        asc(products.name)
      ),

    db
      .select({
        id: catalogSubcategories.id,
        label: catalogSubcategories.name,
      })
      .from(catalogSubcategories)
      .where(
        and(
          eq(catalogSubcategories.categoryId, category.id),
          eq(catalogSubcategories.isVisible, true)
        )
      )
      .orderBy(
        asc(catalogSubcategories.sortOrder),
        asc(catalogSubcategories.name),
        asc(catalogSubcategories.id)
      ),

    db
      .select({
        productId: productSubcategoryAssignments.productId,
        subcategoryId:
          productSubcategoryAssignments.subcategoryId,
      })
      .from(productSubcategoryAssignments)
      .innerJoin(
        products,
        eq(
          products.id,
          productSubcategoryAssignments.productId
        )
      )
      .innerJoin(
        catalogSubcategories,
        eq(
          catalogSubcategories.id,
          productSubcategoryAssignments.subcategoryId
        )
      )
      .where(
        and(
          eq(products.category, category.slug),
          eq(products.isVisible, true),
          eq(catalogSubcategories.categoryId, category.id),
          eq(catalogSubcategories.isVisible, true)
        )
      ),
  ]);

  const productSubcategoryIds =
    new Map<string, Set<number>>();

  for (const assignment of assignmentRows) {
    const ids =
      productSubcategoryIds.get(assignment.productId) ??
      new Set<number>();

    ids.add(assignment.subcategoryId);
    productSubcategoryIds.set(assignment.productId, ids);
  }

  const publicProducts = categoryProducts.map((product) => ({
    ...product,
    subcategoryIds: Array.from(
      productSubcategoryIds.get(product.id) ?? []
    ),
  }));

  const publicSubcategories = subcategoryRows.map(
    (subcategory) => ({
      ...subcategory,
      category: category.slug,
    })
  );

  const { title, description } = categoryCopy(category);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/category/${category.slug}#collection`,
    url: `${SITE_URL}/category/${category.slug}`,
    name: title,
    description,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: categoryProducts.length,
      itemListElement: categoryProducts.map(
        (product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: product.name,
          url: `${SITE_URL}${getProductPath(product)}`,
        })
      ),
    },
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: `${SITE_URL}/#products`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: category.name,
          item: `${SITE_URL}/category/${category.slug}`,
        },
      ],
    },
  };

  // Load the homepage framing only for this category. The catalogue and SEO
  // below remain shared, including the empty state and live product filters.
  let processorSections = null;
  if (category.slug === "processors") {
    const { getProcessorSections } = await import("../_processors/sections");
    processorSections = await getProcessorSections(categoryProducts.length);
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {processorSections?.header}
      <main className="min-h-screen bg-[#fff8f8]">
        {processorSections?.banner ?? (
        <section className="relative overflow-hidden border-b border-brand/10 bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(230,0,0,0.07),transparent_32%),radial-gradient(circle_at_85%_70%,rgba(230,0,0,0.04),transparent_35%)]"
          />

          <div className="relative mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500"
            >
              <Link
                href="/"
                className="transition-colors hover:text-brand"
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/#products"
                className="transition-colors hover:text-brand"
              >
                Products
              </Link>
              <span aria-hidden="true">/</span>
              <span
                aria-current="page"
                className="text-brand"
              >
                {category.name}
              </span>
            </nav>

            <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.22em] text-brand">
              GameX Pakistan
            </p>

            <h1 className="mt-3 max-w-4xl break-words font-display text-3xl font-extrabold uppercase leading-tight text-brand-deep md:text-5xl">
              {title}
            </h1>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#products"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-brand-soft"
              >
                <ArrowLeft className="h-4 w-4" />
                All Products
              </Link>

              <span className="rounded-xl border border-brand/10 bg-[#fff8f8] px-4 py-3 text-xs font-bold text-slate-600">
                {categoryProducts.length}{" "}
                {categoryProducts.length === 1
                  ? "Product"
                  : "Products"}
              </span>
            </div>
          </div>
        </section>
        )}

        {categoryProducts.length > 0 ? (
          <div className="py-6 md:py-8">
            <Products
              key={category.slug}
              products={publicProducts}
              categories={[
                {
                  id: category.slug,
                  label: category.name,
                },
              ]}
              subcategories={publicSubcategories}
              initialCategory={category.slug}
              categoryPage
            />
          </div>
        ) : (
          <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
            <div className="rounded-2xl border border-dashed border-brand/20 bg-white px-6 py-14 text-center">
              <PackageSearch className="mx-auto h-9 w-9 text-brand/60" />

              <h2 className="mt-4 font-display text-xl font-extrabold uppercase text-brand-deep">
                Products Coming Soon
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-500">
                We are currently updating our {category.name}{" "}
                catalogue. Contact GameX for current stock and
                availability.
              </p>

              <Link
                href="/#contact"
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white"
              >
                Contact GameX
              </Link>
            </div>
          </section>
        )}

        {processorSections ? processorSections.suggestions : (
        <section className="mx-auto max-w-7xl px-5 pb-12 md:px-8 md:pb-16">
          <div className="rounded-2xl border border-brand/10 bg-white p-6 md:p-8">
            {category.slug === "storage" ? (
              <>
                <h2 className="font-display text-xl font-extrabold text-brand-deep md:text-2xl">Which SSD fits your PC?</h2>
                <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 md:text-base">
                  M.2 describes the shape of a drive. Check whether your <Link className="font-semibold text-brand underline" href="/category/motherboard">motherboard</Link> slot
                  supports NVMe, SATA or both, and whether it has a mounting point for your drive length.
                  For a gaming PC, add up the space used by your operating system and the games you want to keep installed.
                  If you are comparing used SSDs, ask for a health report for the specific drive.
                </p>
              </>
            ) : category.slug === "case" ? (
              <>
                <h2 className="font-display text-xl font-extrabold text-brand-deep md:text-2xl">Will your components fit?</h2>
                <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 md:text-base">
                  Match the case to your motherboard size, then compare the length of your <Link className="font-semibold text-brand underline" href="/category/graphics-cards">graphics card</Link> with
                  the clearance left after fitting front fans or a radiator. Check the height of an air cooler against the side panel.
                  For a top-mounted liquid cooler, allow room above the RAM and motherboard heatsinks.
                </p>
              </>
            ) : (
              <>
                <h2 className="font-display text-xl font-extrabold uppercase text-brand-deep md:text-2xl">
                  Shop {category.name} at GameX Pakistan
                </h2>
                <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 md:text-base">
                  Compare {category.name} specifications, features and pricing for your next PC upgrade.
                  Send GameX your existing parts list for help checking compatibility.
                </p>
              </>
            )}

            <Link
              href="/#contact"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl border border-brand/15 bg-[#fff8f8] px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand transition-all hover:border-brand hover:bg-brand/[0.04]"
            >
              Contact GameX
            </Link>
          </div>
        </section>
        )}
      </main>
      {processorSections?.footer}
    </>
  );
}