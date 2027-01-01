import { and, asc, eq, inArray, or } from "drizzle-orm";
import { db } from "@/db";
import {
  catalogCategories, footerLinks, footerSettings, footerSocialLinks,
  navbarLinks, navbarSettings, products,
} from "@/db/schema";
import { Navbar } from "@/components/Navbar";
import { Footer, DEFAULT_FOOTER_CONTENT, DEFAULT_FOOTER_LINKS } from "@/components/Footer";
import { ScrollProgress } from "@/components/ui";
import { getStockStatus } from "@/lib/gamex-commerce";
import { getProductPath } from "@/lib/catalogue-paths";
import { formatPrice } from "@/lib/price";
import { getPublicProductCategories } from "@/lib/site-chrome";
import { CategoryBanner } from "./ProcessorBanner";
import { SuggestedProducts } from "./SuggestedProducts";
import styles from "./banner.module.css";
import { selections, type PickedProduct } from "./selections";

function hasLayout(category: string): category is keyof typeof selections {
  return Object.hasOwn(selections, category);
}

async function suggestions(picks: PickedProduct[]) {
  const visible = await db.select({
    id: products.id, slug: products.slug, price: products.price,
    tag: products.tag, image: products.image, specs: products.specs,
  }).from(products).innerJoin(catalogCategories, eq(products.category, catalogCategories.slug))
    .where(and(
      inArray(products.slug, picks.map(p => p.slug)),
      eq(products.isVisible, true),
      eq(catalogCategories.isVisible, true),
      or(eq(catalogCategories.appliesTo, "product"), eq(catalogCategories.appliesTo, "both")),
    ));

  return picks.flatMap(pick => {
    const item = visible.find(p => p.slug === pick.slug);
    if (!item?.image || getStockStatus(item.specs) !== "In stock") return [];
    const image = item.image.replace(
      "https://res.cloudinary.com/rgwaztmm/image/upload/v",
      "https://res.cloudinary.com/rgwaztmm/image/upload/c_limit,w_640,h_500,q_auto:best,f_webp/v"
    );
    return [{
      title: pick.title, label: pick.label, zoom: pick.zoom ?? 1,
      href: getProductPath(item), price: formatPrice(item.price), condition: item.tag, image,
      priceOnRequest: item.price == null,
    }];
  });
}

// Homepage section links must still take shoppers home from a category.
function home(href: string) {
  return href.startsWith("#") ? "/" + href : href;
}

export async function getCategorySections(category: string, count: number) {
  if (!hasLayout(category)) return null;

  const topId = category === "processors" ? "processor-top" : `${category}-top`;
  const picks = selections[category];
  const gridClasses = {
    processors: undefined,
    ram: undefined,
    storage: styles.storageGrid,
    "graphics-cards": `${styles.hardwareGrid} ${styles.gpuGrid}`,
    motherboard: styles.hardwareGrid,
    case: styles.hardwareGrid,
    "power-supply": styles.hardwareGrid,
    accessories: styles.hardwareGrid,
    "gaming-monitor": styles.hardwareGrid,
  };
  const [[nav], links, [footer], navigation, socials, cards, categories] = await Promise.all([
    db.select({
      brandText: navbarSettings.brandText, brandHref: navbarSettings.brandHref,
      logoImage: navbarSettings.logoImage, logoAlt: navbarSettings.logoAlt,
      ctaText: navbarSettings.ctaText, ctaHref: navbarSettings.ctaHref,
      ctaVisible: navbarSettings.ctaVisible, isVisible: navbarSettings.isVisible,
    }).from(navbarSettings).where(eq(navbarSettings.id, "main")).limit(1),
    db.select({ id: navbarLinks.id, href: navbarLinks.href, label: navbarLinks.label })
      .from(navbarLinks).where(eq(navbarLinks.isVisible, true))
      .orderBy(asc(navbarLinks.sortOrder), asc(navbarLinks.id)),
    db.select().from(footerSettings).where(eq(footerSettings.id, "main")).limit(1),
    db.select({ id: footerLinks.id, label: footerLinks.label, href: footerLinks.href })
      .from(footerLinks).where(eq(footerLinks.isVisible, true))
      .orderBy(asc(footerLinks.sortOrder), asc(footerLinks.id)),
    db.select({ id: footerSocialLinks.id, platform: footerSocialLinks.platform, url: footerSocialLinks.url })
      .from(footerSocialLinks).where(eq(footerSocialLinks.isVisible, true))
      .orderBy(asc(footerSocialLinks.sortOrder), asc(footerSocialLinks.id)),
    suggestions(picks),
    getPublicProductCategories(),
  ]);

  const content = footer ?? DEFAULT_FOOTER_CONTENT;
  const footerNav = footer || navigation.length ? navigation : DEFAULT_FOOTER_LINKS;
  return {
    header: (
      <div id={topId} className={styles.navbar}>
        <ScrollProgress />
        {nav?.isVisible !== false && (
          <div className="h-16 md:h-20">
            <Navbar
              categories={categories}
              settings={nav && { ...nav, brandHref: home(nav.brandHref), ctaHref: home(nav.ctaHref) }}
              links={nav || links.length ? links.map(link => ({ ...link, href: home(link.href) })) : undefined}
            />
          </div>
        )}
      </div>
    ),
    gridClass: gridClasses[category],
    banner: <CategoryBanner category={category} count={count} />,
    suggestions: cards.length ? <SuggestedProducts items={cards} /> : null,
    footer: (
      <Footer
        categories={categories}
        content={{
          ...content,
          brandHref: home(content.brandHref),
          ctaHref: home(content.ctaHref),
          backToTopHref: content.backToTopHref === "#home" ? `#${topId}` : content.backToTopHref,
        }}
        links={footerNav.map(link => ({ ...link, href: home(link.href) }))}
        socialLinks={footer || socials.length ? socials : undefined}
      />
    ),
  };
}
