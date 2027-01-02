import Link from "next/link";
import { ArrowLeftRight, ArrowUpRight, Cpu, Fan, Gauge, MemoryStick, Monitor, Package, RotateCcw, ShieldCheck, SlidersHorizontal, Truck, Zap } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { CatalogueDetailItem, RelatedCatalogueItem } from "../CatalogueDetailPage";
import { PhotoGallery } from "../PhotoGallery";
import { galleryImages } from "@/lib/gallery";
import { ASK_WARRANTY } from "@/lib/product-warranty";
import { formatPrice } from "@/lib/price";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { DELIVERY_DAYS, DISPATCH_TEXT, MIN_DELIVERY_PKR, POLICY_PATH, RETURN_DAYS, type StockStatus } from "@/lib/gamex-commerce";
import { comparisonKind } from "../comparison/category";
import { ProductInfo, ShareProduct } from "./Controls";
import { ProductImage } from "./ProductImage";
import { highlights, readSpec } from "./specs";
import s from "./Product.module.css";

const icons = { memory: MemoryStick, clock: Gauge, chip: Cpu, display: Monitor, detail: SlidersHorizontal, power: Zap, cooling: Fan };

type Props = {
  item: CatalogueDetailItem;
  related: RelatedCatalogueItem[];
  stock?: StockStatus;
  warranty?: string;
  deliveryFee: string;
  specs: string[];
  whatsapp: string;
};

export function ProductDetails({ item, related, stock, warranty, deliveryFee, specs, whatsapp }: Props) {
  const url = "https://gamex.pk" + item.canonicalPath;
  const fields = specs.map(readSpec).filter(row => row.value);
  const facts = highlights(fields);
  const photos = galleryImages(item.image, item.images);
  const price = formatPrice(item.price);
  const comparison = comparisonKind(item.categoryHref);

  return (
    <div className={s.page}>
      <ProductInfo
        gallery={
          <section className={s.gallery} aria-label={item.name + " photos"}>
            {photos.length ? (
              <PhotoGallery images={photos} title={item.name} altTexts={item.altTexts} product={{ badge: item.badge }} />
            ) : (
              <div className={s.noPhoto}><Package aria-hidden="true" />Image unavailable</div>
            )}
          </section>
        }
        summary={
          <>
            <div className={s.eyeline}>
              <Link className={s.kicker} href={item.categoryHref}>{item.categoryName}</Link>
              {comparison && (
                <Link
                  className={s.compare}
                  href={item.canonicalPath + "/compare"}
                  prefetch={false}
                  aria-label={"Compare " + comparison.toUpperCase()}
                >
                  <ArrowLeftRight aria-hidden="true" />
                  <span>Compare<span className={s.device}> {comparison.toUpperCase()}</span></span>
                </Link>
              )}
              <ShareProduct title={item.name} url={url} />
            </div>
            <h1 id="product-title" className={s.title}>{item.name}</h1>
            {item.secondaryLabel && <p className={s.note}>{item.secondaryLabel}</p>}
            <div className={s.priceline}>
              <strong className={item.price === null ? s.request : undefined}>
                {price.startsWith("Rs. ") ? <><small>Rs.</small>{" "}{price.slice(4)}</> : price}
              </strong>
              {stock && <span data-stock={stock}>{stock}</span>}
            </div>
            {!stock && <p className={s.note}>Contact GameX to confirm current availability.</p>}
            {facts.length > 0 && (
              <dl className={s.essentials} aria-label="Key specifications">
                {facts.map(({ icon, label, value }) => {
                  const Icon = icons[icon];
                  return (
                    <div key={label}>
                      <dt><Icon aria-hidden="true" />{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  );
                })}
              </dl>
            )}
            {item.mixedBrands && (
              <p className={s.note}><strong>Mixed brands.</strong> The brand and model depend on current stock. Please confirm both before ordering.</p>
            )}
            <div className={s.buy}>
              <a className={s.talk} href={whatsapp} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp aria-hidden="true" />Chat on WhatsApp
              </a>
              <Link className={s.category} href={item.categoryHref}>Browse category<ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </>
        }
        warranty={
          <div className={s.service}>
            <ShieldCheck aria-hidden="true" />
            <div>
              <strong>{warranty || (
                <a href={createWhatsAppUrl(`Hi GameX, please confirm the warranty for ${item.name}.\n${url}`)}
                  target="_blank" rel="noopener noreferrer" className={s.policy}>{ASK_WARRANTY}</a>
              )}</strong>
              <p>Report faulty items within {RETURN_DAYS} days of delivery.</p>
            </div>
          </div>
        }
        deliveryFee={deliveryFee}
        overview={
          item.description?.trim()
            ? item.description.split(/\r?\n/).filter(line => line.trim()).map((line, index) => <p key={index}>{line}</p>)
            : <p>Contact GameX for more details about {item.name}.</p>
        }
        specifications={
          fields.length ? (
            <dl className={s.specs}>
              {fields.map(({ label, value }, index) => (
                <div key={index}>
                  <dt className={label ? undefined : "sr-only"}>{label || "Feature"}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : <p>Contact GameX for the full specifications.</p>
        }
        delivery={
          <div className={s.deliveryGrid}>
            <div>
              <h3><Truck aria-hidden="true" />Delivery across Pakistan</h3>
              <p>{DISPATCH_TEXT} Estimated delivery in {DELIVERY_DAYS}. {item.deliveryLimit === undefined ? "Shipping starts " : "Shipping costs "}<b>{deliveryFee}</b>.{" "}
                {item.deliveryLimit !== MIN_DELIVERY_PKR && "Confirm the charge for your destination before ordering."}</p>
            </div>
            <div>
              <h3><RotateCcw aria-hidden="true" />Returns for faulty items</h3>
              <p>Report faulty items within <b>{RETURN_DAYS} days of delivery</b>. GameX covers return shipping for faulty items.</p>
              <Link href={POLICY_PATH}>Delivery &amp; Return Policy <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        }
      />

      {related.length > 0 && (
        <section className={s.suggested} aria-labelledby="related-items-title">
          <div className={s.recHeading}>
            <h2 id="related-items-title">Similar products <span>&amp; more</span></h2>
            <Link href="/#products">View catalogue <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className={s.recRow}>
            {related.map(entry => (
              <article className={s.recommend} key={entry.id}>
                <Link href={entry.href}>
                  <div className={s.recImg}>
                    {entry.image ? <ProductImage src={entry.image} alt={entry.name} size="related" /> : <Package aria-hidden="true" />}
                  </div>
                  <div className={s.recBody}>
                    <span>{entry.label}</span>
                    <h3>{entry.name}</h3>
                    <div><strong>{formatPrice(entry.price)}</strong><ArrowUpRight aria-hidden="true" /></div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
      <div className={s.seoCopy}>
        <section>
          <h2>Buy {item.name} in Pakistan</h2>
          <p>Review the full specifications and price of {item.name}, then contact GameX for{" "}
            {!stock && "current availability and "}purchase information. Browse more{" "}
            <Link className={s.policy} href={item.categoryHref}>{item.categoryName}</Link> from GameX Pakistan.</p>
        </section>
      </div>
    </div>
  );
}
