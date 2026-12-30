
import { cache } from "react";
import type { Metadata } from "next";
import { and, eq, or } from "drizzle-orm";
import { notFound, permanentRedirect } from "next/navigation";
import { db } from "@/db";
import { merchantSku, productPageName, searchDescription } from "@/lib/product-seo";
import { catalogCategories, products, productSeo, catalogueUrlReservations } from "@/db/schema";
import { CatalogueDetailPage } from "@/components/CatalogueDetailPage";
import { getProductPath } from "@/lib/catalogue-paths";
import { relatedCatalogue } from "@/lib/catalogue-order";
import { galleryImages } from "@/lib/gallery";

import {
  DELIVERY_DAYS,
  getProductBrand,
  getStockStatus,
  isBrandLine,
  offerShippingFields,
  productDeliveryLimit,
  stockOfferFields,
} from "@/lib/gamex-commerce";
import { formatPrice } from "@/lib/price";

const SITE_URL = "https://gamex.pk";

export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{
    productId: string;
  }>;
};

/* =========================================================
   GET PRODUCT BY PERMANENT SLUG OR HISTORICAL ID
   ========================================================= */

const getProduct = cache(async (productId: string) => {
  const rows = await db
    .select({
      id: products.id,
      seo: productSeo.settings,
      slug: products.slug,
      name: products.name,
      category: products.category,
      tag: products.tag,
      price: products.price,
      description: products.description,
      specs: products.specs,
      image: products.image,
      images: products.images,
      updatedAt: products.updatedAt,
      categoryName: catalogCategories.name,
      categorySlug: catalogCategories.slug,
    })
    .from(products)
    .leftJoin(productSeo, eq(productSeo.productId, products.id))
    .leftJoin(catalogueUrlReservations, and(
      eq(catalogueUrlReservations.path, "/product/" + productId),
      eq(catalogueUrlReservations.ownerId, products.id)
    ))
    .leftJoin(
      catalogCategories,
      eq(products.category, catalogCategories.slug)
    )
    .where(
      and(
        eq(products.isVisible, true),
        or(
          eq(products.id, productId),
          eq(products.slug, productId),
          eq(catalogueUrlReservations.ownerId, products.id)
        )
      )
    )
    .limit(1);

  return rows[0] ?? null;
});

/* =========================================================
   DYNAMIC PRODUCT SEO METADATA
   ========================================================= */

// The name, price, condition and stock below are also rendered on the detail page.
// Avoid using unstructured marketing copy for model numbers or capacities.
function productPreview(product: { name: string; tag: string; price: number | null; specs: string[] }) {
  const stock = getStockStatus(product.specs);
  const tag = product.tag.trim().toLowerCase();
  const condition = tag === "new" ? "New" : tag === "used" ? "Used" : "";
  const name = product.name.trim()
    .replace(/\bDDR(\d)\b/gi, "DDR$1")
    .replace(/(\d)gb\b/gi, "$1GB")
    .replace(/(\d)mhz\b/gi, "$1MHz")
    .replace(/\bnvme\b/gi, "NVMe");
  const label = condition && !name.toLowerCase().startsWith(condition.toLowerCase() + " ")
    ? condition + " " + name
    : name;
  const offer = product.price === null
    ? `Request a quote for ${label} from GameX.`
    : `${label} costs ${formatPrice(product.price)} at GameX.`;
  const availability = stock ? stock + "." : "Contact GameX to confirm stock.";
  return {
    title: label + (product.price === null ? " in Pakistan" : " Price in Pakistan"),
    description: `${offer} ${availability} Delivery across Pakistan usually takes ${DELIVERY_DAYS}.`,
  };
}

type ListedProduct = NonNullable<Awaited<ReturnType<typeof getProduct>>>;

// Use the displayed offer for the price in a single "Buy ... for Rs. ..."
// sentence. Never rewrite an editor's saved copy, shipping fees, instalments,
// discounts or comparisons. Social previews and JSON-LD use this same result.
function productDescription(product: ListedProduct, fallback: string) {
  const copy = product.seo?.description;
  if (!copy) {
    return product.seo?.useExcerpt
      ? searchDescription(product.description ?? "", fallback)
      : fallback;
  }
  const priceSentence = /^(Buy [^.!?]+? for )Rs\.?\s*(?:\d{1,3}(?:,\d{3})+|\d+)(?= with \d+ (?:days?|months?|years?) (?:GameX )?warranty\b)/i;
  if (!priceSentence.test(copy) || (copy.match(/\b(?:Rs\.?|PKR)\s*\d/gi) ?? []).length !== 1) return copy;
  if (product.price === null) return fallback;
  return copy.replace(priceSentence, "$1" + formatPrice(product.price));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { productId } = await params;
  const product = await getProduct(productId);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const defaults = productPreview(product);
  const title = product.seo?.title || defaults.title + " | GameX";
  const description = productDescription(product, defaults.description);
  const keywords = [product.seo?.focusKeyword, ...(product.seo?.tags ?? [])].filter((word): word is string => !!word);
  const canonical = getProductPath(product);

  return {
    title: { absolute: title },
    keywords: keywords.length ? [...new Set(keywords)] : undefined,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_PK",
      url: `${SITE_URL}${canonical}`,
      siteName: "GameX Pakistan",
      title,
      description,
      images: [
        {
          url: product.image,
          alt: product.seo?.coverAlt || `${product.name} at GameX Pakistan`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

/* =========================================================
   PRODUCT DETAIL PAGE
   ========================================================= */

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { productId } = await params;
  const product = await getProduct(productId);

  if (!product) {
    notFound();
  }

  /* =======================================================
     CATEGORY INFORMATION
     ======================================================= */

  const categoryName =
    product.categoryName ?? product.category;

  const categoryUrl = product.categorySlug
    ? `/category/${product.categorySlug}`
    : "/#products";

  /* =======================================================
     PERMANENT CANONICAL URL
     ======================================================= */

  const canonicalPath = getProductPath(product);

  /*
   * Redirect historical internal ID-based URLs to the
   * permanent database-backed product slug.
   */

  if (
    `/product/${encodeURIComponent(productId)}` !==
    canonicalPath
  ) {
    permanentRedirect(canonicalPath);
  }

  const productUrl = `${SITE_URL}${canonicalPath}`;

  /* =======================================================
     PRODUCT STRUCTURED DATA
     ======================================================= */

  const brand = getProductBrand(product.name, product.specs, product.seo?.title);
  const displayName = productPageName(product, brand);
  const deliveryLimit = productDeliveryLimit(product.category, product.name);
  const mixedBrands = !brand && !product.specs.some(isBrandLine) && (
    product.category === "ram" ||
    (product.category === "storage" && /\bnvme\b/i.test(product.name))
  );
  const pageDetails = {
    "@context": "https://schema.org",
    name: displayName,
    url: productUrl,
    image: galleryImages(product.image, product.images),
    description: productDescription(product, productPreview(product).description),
  };
  // Price-on-request pages have no offer or reviews. Keep them indexable without
  // presenting them as priced merchant listings or fabricating a zero price.
  const pageStructuredData = product.price === null
    ? { ...pageDetails, "@type": "ItemPage" }
    : {
      ...pageDetails,
      "@type": "Product",
      "@id": `${productUrl}#product`,
      sku: merchantSku("product", product.id),
      ...(brand ? { brand: { "@type": "Brand", name: brand } } : {}),
      category: categoryName,
      offers: {
        "@type": "Offer",
        url: productUrl,
        priceCurrency: "PKR",
        price: String(product.price),
        ...stockOfferFields(product.specs, product.tag),
        ...offerShippingFields(deliveryLimit),
        seller: {
          "@type": "OnlineStore",
          "@id": `${SITE_URL}/#organization`,
          name: "GameX",
          url: SITE_URL,
        },
      },
    };

  /* =======================================================
     BREADCRUMB STRUCTURED DATA
     ======================================================= */

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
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
        name: categoryName,
        item: product.categorySlug
          ? `${SITE_URL}/category/${product.categorySlug}`
          : `${SITE_URL}/#products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: displayName,
        item: productUrl,
      },
    ],
  };

  /* =======================================================
     RELATED PRODUCTS
     ======================================================= */

  const candidates = await db
    .select()
    .from(products)
    .where(eq(products.isVisible, true));

  const recommendations = relatedCatalogue(
    candidates,
    product
  );

  const categoryRows = await db
    .select({
      slug: catalogCategories.slug,
      name: catalogCategories.name,
    })
    .from(catalogCategories)
    .where(eq(catalogCategories.isVisible, true));

  const categoryNames = new Map(
    categoryRows.map((row) => [
      row.slug,
      row.name,
    ])
  );

  /* =======================================================
     RENDER PRODUCT PAGE
     ======================================================= */

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData)
            .replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData)
            .replace(/</g, "\\u003c"),
        }}
      />

      <CatalogueDetailPage
        item={{
          id: product.id,
          canonicalPath,
          kind: "product",
          deliveryLimit,
          mixedBrands,
          name: displayName,
          price: product.price,
          description: product.description,
          specs: brand && !product.specs.some(isBrandLine)
            ? [`Brand: ${brand}`, ...product.specs]
            : product.specs,
          image: product.image,
          images: product.images,
          altTexts: {
            ...product.seo?.galleryAlt,
            [product.image]: product.seo?.coverAlt || product.name,
          },
          badge: product.tag,
          categoryName,
          categoryHref: categoryUrl,
        }}
        related={recommendations.map((entry) => ({
          id: entry.id,
          name: entry.name,
          price: entry.price,
          image: entry.image,
          label:
            categoryNames.get(entry.category) ??
            entry.category,
          href: getProductPath(entry),
        }))}
      />
    </>
  );
}
