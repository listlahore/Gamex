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
import { CategoryBanner } from "./ProcessorBanner";
import { SuggestedProducts } from "./SuggestedProducts";
import styles from "./banner.module.css";

// The approved selection, short card titles and photo framing. All offer
// details come from the same public catalogue as the main product grid.
type PickedProduct = { slug: string; label: string; title: string; zoom?: number };

const processorPicks: PickedProduct[] = [
  { slug: "tuf-b450m-pro-gaming", label: "Motherboard", title: "ASUS TUF B450M-PRO Gaming" },
  { slug: "frozn-a410-td", label: "CPU Cooler", title: "ID-COOLING FROZN A410 TD" },
  { slug: "geforce-rtxtm-3070-gaming-oc-8g", label: "Graphics Card", title: "Gigabyte RTX 3070 Gaming OC 8GB", zoom: 1.48 },
  { slug: "ddr4-16gb-3200mhz-2", label: "RAM", title: "Crucial 16GB DDR4 3200MHz" },
  { slug: "gigabyte-b450m-ds3h", label: "Motherboard", title: "Gigabyte B450M DS3H" },
  { slug: "thermalright-frozen-infinity-360-black", label: "CPU Cooler", title: "Thermalright Frozen Infinity 360 Black", zoom: 1.16 },
  { slug: "tuf-gaming-650w-80-bronze", label: "Power Supply", title: "ASUS TUF Gaming 650W 80+ Bronze", zoom: 1.03 },
  { slug: "id-cooling-flow-500-air-micro-atx-pc-case", label: "PC Case", title: "ID-COOLING Flow 500 Air" },
];

const ramPicks: PickedProduct[] = [
  { slug: "tuf-b450m-pro-gaming", label: "Motherboard", title: "ASUS TUF B450M-PRO Gaming" },
  { slug: "ryzen-5-5600", label: "Processor", title: "AMD Ryzen 5 5600" },
  { slug: "bat-themed-ram-heatsink", label: "RAM Accessory", title: "Bat Themed RAM Heatsink" },
  { slug: "512gb-nvme-gen-4", label: "Storage", title: "512GB NVMe Gen 4 SSD" },
  { slug: "gigabyte-b450m-ds3h", label: "Motherboard", title: "Gigabyte B450M DS3H" },
  { slug: "ryzen-5-3600", label: "Processor", title: "AMD Ryzen 5 3600" },
  { slug: "ice-blade-argb-ram-heatsink", label: "RAM Accessory", title: "ICE Blade ARGB RAM Heatsink" },
  { slug: "frozn-a410-td", label: "CPU Cooler", title: "ID-COOLING FROZN A410 TD" },
];

const storagePicks: PickedProduct[] = [
  { slug: "gigabyte-b450m-ds3h", label: "Motherboard", title: "Gigabyte B450M DS3H" },
  { slug: "ryzen-5-5600", label: "Processor", title: "AMD Ryzen 5 5600" },
  { slug: "ddr4-16gb-3200mhz-2", label: "RAM", title: "16GB DDR4 3200MHz Desktop RAM" },
  { slug: "geforce-rtxtm-3070-gaming-oc-8g", label: "Graphics Card", title: "Gigabyte RTX 3070 Gaming OC 8GB", zoom: 1.48 },
  { slug: "tuf-b450m-pro-gaming", label: "Motherboard", title: "ASUS TUF B450M-PRO Gaming" },
  { slug: "ryzen-5-3600", label: "Processor", title: "AMD Ryzen 5 3600" },
  { slug: "frozn-a410-td", label: "CPU Cooler", title: "ID-COOLING FROZN A410 TD" },
  { slug: "id-cooling-flow-500-air-micro-atx-pc-case", label: "PC Case", title: "ID-COOLING Flow 500 Air" },
];

const layouts = {
  processors: { topId: "processor-top", picks: processorPicks },
  ram: { topId: "ram-top", picks: ramPicks },
  storage: { topId: "storage-top", picks: storagePicks },
};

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

export async function getCategorySections(category: keyof typeof layouts, count: number) {
  const { topId, picks } = layouts[category];
  const [[nav], links, [footer], navigation, socials, cards] = await Promise.all([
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
              settings={nav && { ...nav, brandHref: home(nav.brandHref), ctaHref: home(nav.ctaHref) }}
              links={nav || links.length ? links.map(link => ({ ...link, href: home(link.href) })) : undefined}
            />
          </div>
        )}
      </div>
    ),
    gridClass: category === "storage" ? styles.storageGrid : undefined,
    banner: <CategoryBanner category={category} count={count} />,
    suggestions: cards.length ? <SuggestedProducts items={cards} /> : null,
    footer: (
      <div className={styles.footer}>
        <Footer
          content={{ ...content, brandHref: home(content.brandHref), ctaHref: home(content.ctaHref),
            backToTopHref: content.backToTopHref === "#home" ? `#${topId}` : content.backToTopHref }}
          links={footerNav.map(link => ({ ...link, href: home(link.href) }))}
          socialLinks={footer || socials.length ? socials : undefined}
        />
      </div>
    ),
  };
}
