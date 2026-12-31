import type {
  Metadata,
} from "next";
import Link from "next/link";
import { buildComponent, buildLabel, displayBuild } from "@/lib/build-label";
import { getBuildPath } from "@/lib/catalogue-paths";
import { formatPrice } from "@/lib/price";

import {
  and,
  asc,
  eq,
  or,
} from "drizzle-orm";

import {
  notFound,
} from "next/navigation";

import {
  db,
} from "@/db";

import {
  catalogCategories,
  customBuilds,
  navbarLinks as navbarLinksTable,
  navbarSettings as navbarSettingsTable,
  pcBuilderSettings,
  products,
} from "@/db/schema";

import {
  catalogSubcategories,
  pcBuilderCategorySettings,
  productSubcategoryAssignments,
} from "@/db/catalog-extensions";

import {
  Navbar,
  DEFAULT_NAVBAR_LINKS,
  DEFAULT_NAVBAR_SETTINGS,
} from "@/components/Navbar";

import {
  PcBuilder,
} from "@/components/PcBuilder";

import {
  ScrollProgress,
} from "@/components/ui";

export const dynamic =
  "force-dynamic";

const builderTitle = "Build Your Gaming PC in Pakistan | GameX";
const builderDescription = "Build your custom gaming PC with GameX Pakistan. Choose components, calculate your total and request a quotation on WhatsApp.";
const builderPreview = { title: builderTitle, description: builderDescription, images: ["/icon.png"] };

export const metadata: Metadata = {
  title: { absolute: builderTitle },
  description: builderDescription,
  openGraph: {
    ...builderPreview, type: "website", locale: "en_PK", siteName: "GameX Pakistan", url: "/build-your-rig",
  },
  twitter: { ...builderPreview, card: "summary" },

  alternates: {
    canonical:
      "/build-your-rig",
  },
};

const DEFAULT_SETTINGS = {
  title:
    "Build Your Gaming PC",

  subtitle:
    "Choose your components, calculate your total, and send your complete build to GameX on WhatsApp.",

  readyBuildsLabel:
    "Ready Builds",

  scratchBuilderLabel:
    "Build From Scratch",

  quoteButtonText:
    "Get Quote on WhatsApp",

  whatsappNumber:
    "923036009123",

  showReadyBuilds:
    true,

  showScratchBuilder:
    true,

  isVisible:
    true,
};

function homepageHref(
  href: string
) {
  return href.startsWith(
    "#"
  )
    ? `/${href}`
    : href;
}

export default async function BuildYourRigPage() {
  const [
    navbarSettingsRows,
    databaseNavbarLinks,
    settingsRows,
    catalogCategoryRows,
    builderCategoryRows,
    subcategoryRows,
    assignmentRows,
    catalogProducts,
    builds,
  ] =
    await Promise.all([
      db
        .select({
          brandText:
            navbarSettingsTable.brandText,

          brandHref:
            navbarSettingsTable.brandHref,

          logoImage:
            navbarSettingsTable.logoImage,

          logoAlt:
            navbarSettingsTable.logoAlt,

          ctaText:
            navbarSettingsTable.ctaText,

          ctaHref:
            navbarSettingsTable.ctaHref,

          ctaVisible:
            navbarSettingsTable.ctaVisible,

          isVisible:
            navbarSettingsTable.isVisible,
        })
        .from(
          navbarSettingsTable
        )
        .where(
          eq(
            navbarSettingsTable.id,
            "main"
          )
        )
        .limit(
          1
        ),

      db
        .select({
          id:
            navbarLinksTable.id,

          label:
            navbarLinksTable.label,

          href:
            navbarLinksTable.href,
        })
        .from(
          navbarLinksTable
        )
        .where(
          eq(
            navbarLinksTable.isVisible,
            true
          )
        )
        .orderBy(
          asc(
            navbarLinksTable.sortOrder
          ),

          asc(
            navbarLinksTable.id
          )
        ),

      db
        .select()
        .from(
          pcBuilderSettings
        )
        .where(
          eq(
            pcBuilderSettings.id,
            "main"
          )
        )
        .limit(
          1
        ),

      /*
       * IMPORTANT:
       *
       * Builder categories now come from
       * catalog_categories.
       *
       * No more pcBuilderCategories slug mismatch.
       */
      db
        .select()
        .from(
          catalogCategories
        )
        .where(
          and(
            eq(
              catalogCategories.isVisible,
              true
            ),

            or(
              eq(
                catalogCategories.appliesTo,
                "product"
              ),

              eq(
                catalogCategories.appliesTo,
                "both"
              )
            )
          )
        )
        .orderBy(
          asc(
            catalogCategories.sortOrder
          ),

          asc(
            catalogCategories.id
          )
        ),

      db
        .select()
        .from(
          pcBuilderCategorySettings
        ),

      db
        .select()
        .from(
          catalogSubcategories
        )
        .where(
          eq(
            catalogSubcategories.isVisible,
            true
          )
        )
        .orderBy(
          asc(
            catalogSubcategories.sortOrder
          ),

          asc(
            catalogSubcategories.id
          )
        ),

      db
        .select()
        .from(
          productSubcategoryAssignments
        ),

      db
        .select({
          id:
            products.id,

          slug:
            products.slug,

          name:
            products.name,

          category:
            products.category,

          tag:
            products.tag,

          price:
            products.price,

          description:
            products.description,

          specs:
            products.specs,

          image:
            products.image,

          sortOrder:
            products.sortOrder,
        })
        .from(
          products
        )
        .where(
          eq(
            products.isVisible,
            true
          )
        )
        .orderBy(
          asc(
            products.sortOrder
          ),

          asc(
            products.name
          )
        ),

      db
        .select({
          id:
            customBuilds.id,

          slug:
            customBuilds.slug,

          name:
            customBuilds.name,

          role:
            customBuilds.role,

          badge:
            customBuilds.badge,

          price:
            customBuilds.price,

          description:
            customBuilds.description,

          specs:
            customBuilds.specs,

          image:
            customBuilds.image,
        })
        .from(
          customBuilds
        )
        .where(
          eq(
            customBuilds.isVisible,
            true
          )
        )
        .orderBy(
          asc(
            customBuilds.sortOrder
          ),

          asc(
            customBuilds.name
          )
        ),
    ]);

  const settings =
    settingsRows[0] ??
    DEFAULT_SETTINGS;

  if (
    !settings.isVisible
  ) {
    notFound();
  }

  const builderSettingsByCategoryId =
    new Map(
      builderCategoryRows.map(
        (
          row
        ) => [
          row.catalogCategoryId,
          row,
        ]
      )
    );

  /*
   * Main Builder categories.
   *
   * Every visible PRODUCT category automatically exists.
   *
   * Builder-specific settings are optional.
   */
  const publicCategories =
    catalogCategoryRows
      .map(
        (
          category
        ) => {
          const builderSettings =
            builderSettingsByCategoryId.get(
              category.id
            );

          return {
            id:
              category.id,

            name:
              category.name,

            slug:
              category.slug,

            description:
              builderSettings
                ?.description ||
              `Choose your ${category.name.toLowerCase()}.`,

            helpText:
              builderSettings
                ?.helpText ||
              "",

            isRequired:
              builderSettings
                ?.isRequired ??
              false,

            isVisible:
              builderSettings
                ?.isVisible ??
              true,

            sortOrder:
              builderSettings
                ?.sortOrder ??
              category.sortOrder,
          };
        }
      )
      .filter(
        (
          category
        ) =>
          category.isVisible
      )
      .sort(
        (
          a,
          b
        ) =>
          a.sortOrder -
            b.sortOrder ||
          a.id -
            b.id
      )
      .map(
        ({
          isVisible:
            _isVisible,

          sortOrder:
            _sortOrder,

          ...category
        }) =>
          category
      );

  const subcategoryById =
    new Map(
      subcategoryRows.map(
        (
          row
        ) => [
          row.id,
          row,
        ]
      )
    );

  const assignmentByProductId =
    new Map(
      assignmentRows.map(
        (
          row
        ) => [
          row.productId,
          row.subcategoryId,
        ]
      )
    );

  const publicProducts =
    catalogProducts.map(
      (
        product
      ) => {
        const subcategoryId =
          assignmentByProductId.get(
            product.id
          );

        const subcategory =
          subcategoryId
            ? subcategoryById.get(
                subcategoryId
              )
            : undefined;

        return {
          id:
            product.id,

          slug:
            product.slug,

          name:
            product.name,

          category:
            product.category,

          tag:
            product.tag,

          price:
            product.price,

          description:
            product.description,

          specs:
            product.specs,

          image:
            product.image,

          subcategoryId:
            subcategory
              ?.id ??
            null,

          subcategoryName:
            subcategory
              ?.name ??
            "",
        };
      }
    );

  const rawNavbarContent =
    navbarSettingsRows[0] ??
    DEFAULT_NAVBAR_SETTINGS;

  const navbarContent = {
    ...rawNavbarContent,

    brandHref:
      homepageHref(
        rawNavbarContent.brandHref
      ),

    ctaHref:
      rawNavbarContent.ctaHref ||
      "/build-your-rig",
  };

  const rawNavbarLinks =
    navbarSettingsRows[0]
      ? databaseNavbarLinks
      : databaseNavbarLinks.length >
          0
        ? databaseNavbarLinks
        : DEFAULT_NAVBAR_LINKS;

  const publicNavbarLinks =
    rawNavbarLinks.map(
      (
        link
      ) => ({
        ...link,

        href:
          homepageHref(
            link.href
          ),
      })
    );

  return (
    <>
      <ScrollProgress />

      <Navbar
        categories={catalogCategoryRows.map(({ slug, name }) => ({ id: slug, label: name }))}
        settings={
          navbarContent
        }
        links={
          publicNavbarLinks
        }
      />

      <PcBuilder
        settings={{
          title:
            settings.title,

          subtitle:
            settings.subtitle,

          readyBuildsLabel:
            settings.readyBuildsLabel,

          scratchBuilderLabel:
            settings.scratchBuilderLabel,

          quoteButtonText:
            settings.quoteButtonText,

          whatsappNumber:
            settings.whatsappNumber,

          showReadyBuilds:
            settings.showReadyBuilds,

          showScratchBuilder:
            settings.showScratchBuilder,
        }}
        categories={
          publicCategories
        }
        products={
          publicProducts
        }
        builds={builds.map(displayBuild)}
      />

      {settings.showReadyBuilds && builds.length > 0 && (
        <section id="ready-builds" aria-labelledby="ready-builds-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-6 md:px-8">
          <h2 id="ready-builds-title" className="font-display text-2xl font-extrabold text-brand-deep">Compare ready gaming PCs</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {builds.map(build => (
              <li key={build.id}>
                <Link href={getBuildPath(build)} className="flex h-full flex-wrap items-center justify-between gap-3 rounded-xl border border-brand/15 p-5 hover:border-brand focus-visible:outline-brand">
                  <span className="min-w-0 break-words">
                    <strong className="block text-brand-deep">{buildLabel(build)}</strong>
                    <span className="text-sm text-slate-600">{buildComponent(build.specs, "gpu") || build.role}</span>
                  </span>
                  <span className="font-bold text-brand">{build.price !== null ? "From " : ""}{formatPrice(build.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="pc-build-guide" className="mx-auto max-w-7xl px-5 pb-16 pt-8 md:px-8">
        <div className="rounded-2xl border border-brand/10 bg-white p-6 md:p-8">
          <h2 id="pc-build-guide" className="font-display text-2xl font-extrabold text-brand-deep">How to plan a custom gaming PC in Pakistan</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600 md:text-base">
            <p>Start with your budget, the games you play and your monitor resolution. A balanced configuration matters more than spending most of your budget on one component. Compare a processor and graphics card together, then choose a compatible motherboard and memory.</p>
            <p>Check the CPU socket and supported memory type, power supply capacity and connectors, graphics card clearance, cooling and storage before finalizing your configuration. If you are reusing parts from an existing PC, include those details when asking GameX for advice.</p>
            {settings.showScratchBuilder && <p>Use the component selector above to compare available parts and estimate your total in PKR. Send your configuration to GameX on WhatsApp for current pricing, compatibility and availability confirmation. The calculator is an estimate, not a confirmed order.</p>}
            {settings.showReadyBuilds && <p>Compare the CPU and graphics card in each ready build. Open a build for its full parts list and starting price.</p>}
          </div>
          {catalogCategoryRows.some((category) => catalogProducts.some((product) => product.category === category.slug)) && (
            <nav aria-label="Browse PC components" className="mt-6">
              <h3 className="font-display text-lg font-bold text-brand-deep">Compare PC components</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {catalogCategoryRows.filter((category) => catalogProducts.some((product) => product.category === category.slug)).map((category) => (
                  <li key={category.id}>
                    <Link href={`/category/${encodeURIComponent(category.slug)}`} className="inline-flex rounded-lg border border-brand/15 px-4 py-2 text-sm font-semibold text-brand hover:bg-brand/5">{category.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
