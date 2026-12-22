
import { cache } from "react";
import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import { notFound, permanentRedirect } from "next/navigation";
import { db } from "@/db";
import { customBuilds } from "@/db/schema";
import { CatalogueDetailPage } from "@/components/CatalogueDetailPage";
import { getBuildPath } from "@/lib/catalogue-paths";
import { relatedCatalogue } from "@/lib/catalogue-order";
import { galleryImages } from "@/lib/gallery";

import { getStockStatus, stockOfferFields } from "@/lib/gamex-commerce";
import { formatPrice } from "@/lib/price";

const SITE_URL = "https://gamex.pk";

export const dynamic = "force-dynamic";

type BuildPageProps = {
  params: Promise<{
    buildId: string;
  }>;
};

/* =========================================================
   GET VISIBLE BUILDS
   ========================================================= */

const getBuilds = cache(async () =>
  db
    .select()
    .from(customBuilds)
    .where(eq(customBuilds.isVisible, true))
);

/* =========================================================
   GET BUILD BY PERMANENT SLUG OR HISTORICAL ID
   ========================================================= */

const getBuild = cache(async (buildId: string) => {
  const builds = await getBuilds();

  return (
    builds.find((build) => build.id === buildId) ??
    builds.find((build) => build.slug === buildId) ??
    null
  );
});

/* =========================================================
   DYNAMIC BUILD SEO METADATA
   ========================================================= */

// Generic build names recur. Distinguish them with the components the shopper can see.
function buildLabel(build: { name: string; role: string; specs: string[] }) {
  const name = build.name.trim().replace(/\bgaming pc\b/i, "Gaming PC");
  if (!/^gaming pc(?: build)?$/i.test(name)) return name;
  const cpu = build.specs
    .find((line) => /^\s*(?:cpu|processor)\s*:/i.test(line))
    ?.split(":").slice(1).join(":").replace(/\s*\((?:new|used)\)\s*$/i, "").trim();
  return cpu ? `${name} with ${cpu}` : [name, build.role.trim()].filter(Boolean).join(" | ");
}

export async function generateMetadata({
  params,
}: BuildPageProps): Promise<Metadata> {
  const { buildId } = await params;
  const build = await getBuild(buildId);

  if (!build) {
    return {
      title: "Gaming PC Build Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const label = buildLabel(build);
  const title = label + (build.price === null ? " in Pakistan" : " Price in Pakistan");
  const stock = getStockStatus(build.specs);
  const quote = build.price === null
    ? `Request a quote for ${label}.`
    : `${label} starts at ${formatPrice(build.price)}.`;
  const description = `${quote} ${stock ? stock + "." : "Contact GameX to confirm availability."} Compare components and customize your build.`;
  const canonical = getBuildPath(build);

  return {
    title: { absolute: title + " | GameX" },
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
          url: build.image,
          alt: `${build.name} custom gaming PC build at GameX Pakistan`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | GameX`,
      description,
      images: [build.image],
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
   BUILD DETAIL PAGE
   ========================================================= */

export default async function BuildPage({
  params,
}: BuildPageProps) {
  const { buildId } = await params;
  const build = await getBuild(buildId);

  if (!build) {
    notFound();
  }

  const candidates = await getBuilds();

  /* =======================================================
     PERMANENT CANONICAL URL
     ======================================================= */

  const canonicalPath = getBuildPath(build);

  if (
    `/build/${encodeURIComponent(buildId)}` !==
    canonicalPath
  ) {
    permanentRedirect(canonicalPath);
  }

  const buildUrl = `${SITE_URL}${canonicalPath}`;
  const label = buildLabel(build);

  /* =======================================================
     PRODUCT STRUCTURED DATA
     ======================================================= */

  const pageDetails = {
    "@context": "https://schema.org",
    name: label,
    url: buildUrl,
    image: galleryImages(build.image, build.images),
    description: build.description,
  };
  // Price-on-request pages have no offer or reviews. Keep them indexable without
  // presenting them as priced merchant listings or fabricating a zero price.
  const pageStructuredData = build.price === null
    ? { ...pageDetails, "@type": "ItemPage" }
    : {
      ...pageDetails,
      "@type": "Product",
      "@id": `${buildUrl}#product`,
      sku: build.id,
      category: "Custom Gaming PC",
      brand: {
        "@type": "Brand",
        name: "GameX",
      },
      offers: {
        "@type": "Offer",
        url: buildUrl,
        priceCurrency: "PKR",
        price: String(build.price),
        ...stockOfferFields(build.specs, build.badge),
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
        name: "Custom Builds",
        item: `${SITE_URL}/#builds`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: label,
        item: buildUrl,
      },
    ],
  };

  /* =======================================================
     RELATED BUILDS
     ======================================================= */

  const recommendations = relatedCatalogue(
    candidates,
    build
  );

  /* =======================================================
     RENDER BUILD DETAIL PAGE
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
          id: build.id,
          canonicalPath,
          kind: "build",
          name: label,
          price: build.price,
          description: build.description,
          specs: build.specs,
          image: build.image,
          images: build.images,
          badge: build.badge,
          categoryName: "Custom Builds",
          categoryHref: "/#builds",
          secondaryLabel: build.role,
        }}
        related={recommendations.map((entry) => ({
          id: entry.id,
          name: entry.name,
          price: entry.price,
          image: entry.image,
          label: entry.role || "Custom Build",
          href: getBuildPath(entry),
        }))}
      />
    </>
  );
}
