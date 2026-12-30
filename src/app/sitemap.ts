import { merchantSku } from "@/lib/product-seo";
import { articleModified } from "@/lib/build-guide";

import type { MetadataRoute } from "next";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  blogPosts,
  catalogCategories,
  customBuilds,
  pcBuilderSettings,
  products,
} from "@/db/schema";
import {
  getProductPath,
  getBuildPath,
} from "@/lib/catalogue-paths";

import { POLICY_PATH } from "@/lib/gamex-commerce";

const SITE_URL = "https://gamex.pk";

// The delivery policy and every detail page changed together. Keep this fixed
// between releases so fetching the sitemap never advances lastmod by itself.
const deliveryUpdated = new Date("2026-12-28T17:04:00+05:00");
// Mark just the affected structured data and stale offer excerpt at release.
const offerUpdate = new Date("2026-12-30T20:02:00+05:00");
function detailModified(kind: "product" | "build", item: { id: string; slug: string | null; updatedAt: Date }) {
  const changed = merchantSku(kind, item.id) !== item.id ||
    (kind === "product" && item.slug === "ryzen-5-5600x");
  const release = changed ? offerUpdate : deliveryUpdated;
  return item.updatedAt > release ? item.updatedAt : release;
}

export const dynamic = "force-dynamic";

/* =========================================================
   DYNAMIC SITEMAP
   ========================================================= */

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  /* =======================================================
     VISIBLE CATEGORIES
     ======================================================= */

  const categories = await db
    .select({
      slug: catalogCategories.slug,
      appliesTo: catalogCategories.appliesTo,
      updatedAt: catalogCategories.updatedAt,
    })
    .from(catalogCategories)
    .where(eq(catalogCategories.isVisible, true))
    .orderBy(
      asc(catalogCategories.sortOrder),
      asc(catalogCategories.id)
    );

  /* =======================================================
     VISIBLE PRODUCTS WITH PERMANENT SLUGS
     ======================================================= */

  const visibleProducts = await db
    .select({
      id: products.id,
      slug: products.slug,
      name: products.name,
      category: products.category,
      updatedAt: products.updatedAt,
    })
    .from(products)
    .where(eq(products.isVisible, true))
    .orderBy(
      asc(products.sortOrder),
      asc(products.name)
    );

  /* =======================================================
     VISIBLE BUILDS WITH PERMANENT SLUGS
     ======================================================= */

  const visibleBuilds = await db
    .select({
      id: customBuilds.id,
      slug: customBuilds.slug,
      name: customBuilds.name,
      updatedAt: customBuilds.updatedAt,
    })
    .from(customBuilds)
    .where(eq(customBuilds.isVisible, true))
    .orderBy(
      asc(customBuilds.sortOrder),
      asc(customBuilds.name)
    );

  /* =======================================================
     VISIBLE BLOG POSTS
     ======================================================= */

  const visibleBlogPosts = await db
    .select({
      slug: blogPosts.slug,
      content: blogPosts.content,
      excerpt: blogPosts.excerpt,
      publishedAt: blogPosts.publishedAt,
      updatedAt: blogPosts.updatedAt,
    })
    .from(blogPosts)
    .where(eq(blogPosts.isVisible, true))
    .orderBy(desc(blogPosts.publishedAt));

  /* =======================================================
     PC BUILDER SETTINGS
     ======================================================= */

  const builderSettingsRows = await db
    .select({
      isVisible: pcBuilderSettings.isVisible,
      updatedAt: pcBuilderSettings.updatedAt,
    })
    .from(pcBuilderSettings)
    .where(eq(pcBuilderSettings.id, "main"))
    .limit(1);

  const builderSettings = builderSettingsRows[0];

  const builderIsVisible =
    builderSettings?.isVisible ?? true;

  /* =======================================================
     CATEGORIES CONTAINING VISIBLE PRODUCTS
     ======================================================= */

  const updatedByCategory = new Map<string, Date>();
  for (const { category, updatedAt } of visibleProducts) {
    const latest = updatedByCategory.get(category);
    if (!latest || latest < updatedAt) updatedByCategory.set(category, updatedAt);
  }

  /* =======================================================
     CATEGORY URLS
     ======================================================= */

  const categoryUrls: MetadataRoute.Sitemap =
    categories
      .filter(
        (category) =>
          (
            category.appliesTo === "product" ||
            category.appliesTo === "both"
          ) &&
          updatedByCategory.has(category.slug)
      )
      .map((category) => ({
        url: `${SITE_URL}/category/${category.slug}`,
        lastModified: new Date(Math.max(
          category.updatedAt.getTime(),
          category.slug === "gaming-monitor" ? deliveryUpdated.getTime() : 0,
          updatedByCategory.get(category.slug)!.getTime()
        )),
        changeFrequency: "weekly",
        priority: 0.8,
      }));

  /* =======================================================
     PERMANENT PRODUCT URLS
     ======================================================= */

  const productUrls: MetadataRoute.Sitemap =
    visibleProducts.map((product) => ({
      url: `${SITE_URL}${getProductPath(product)}`,
      lastModified: detailModified("product", product),
      changeFrequency: "weekly",
      priority: 0.9,
    }));

  /* =======================================================
     PERMANENT BUILD URLS
     ======================================================= */

  const buildUrls: MetadataRoute.Sitemap =
    visibleBuilds.map((build) => ({
      url: `${SITE_URL}${getBuildPath(build)}`,
      lastModified: detailModified("build", build),
      changeFrequency: "weekly",
      priority: 0.9,
    }));

  /* =======================================================
     BLOG POST URLS
     ======================================================= */

  const blogPostUrls: MetadataRoute.Sitemap =
    visibleBlogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
      lastModified: articleModified(post),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  /* =======================================================
     PC BUILDER URL
     ======================================================= */

  const builderUrls: MetadataRoute.Sitemap =
    builderIsVisible
      ? [
          {
            url: `${SITE_URL}/build-your-rig`,
            ...(builderSettings
              ? {
                  lastModified:
                    builderSettings.updatedAt,
                }
              : {}),
            changeFrequency: "weekly",
            priority: 0.9,
          },
        ]
      : [];

  /* =======================================================
     COMPLETE SITEMAP
     ======================================================= */

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "daily",
      priority: 1,
    },

    ...builderUrls,

    {
      url: `${SITE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },

    { url: `${SITE_URL}${POLICY_PATH}`, lastModified: deliveryUpdated },

    ...categoryUrls,

    ...productUrls,

    ...buildUrls,

    ...blogPostUrls,
  ];
}
