import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronRight, House } from "lucide-react";
import amd from "./amdCPU.webp";
import intel from "./intelCPU.webp";
import ddr4 from "./ddr4.webp";
import sataHdd from "./sata-hdd.webp";
import nvme from "./nvme.webp";
import ventus from "./msi-ventus.webp";
import radeon from "./radeon-9070-xt.webp";
import gpu from "./graphics-card.webp";
import strix from "./strix.webp";
import tuf from "./tuf.webp";
import sonicC19 from "./sonic-c19.webp";
import sonicBlack from "./sonic-c05-black.webp";
import sonicWhite from "./sonic-c05-white.webp";
import flow from "./flow.webp";
import powerSupply from "./power-supply.webp";
import infinityFan from "./gamex-infinity.webp";
import ramCover from "./gamex-ram-cover.webp";
import rowFan from "./gamex-row-fan.webp";
import gamexCooler from "./gamex-cooler.webp";
import monitor from "./monitor.webp";
import monitorBack from "./monitor-back.webp";
import styles from "./banner.module.css";

const hardware = {
  "graphics-cards": {
    label: "Graphics Cards", title: "Graphics Card", suffix: "Prices in Pakistan",
    lead: "Compare NVIDIA GeForce and AMD Radeon GPUs", detail: " by price and video memory",
    art: styles.gpus, photos: [ventus, radeon, gpu],
  },
  motherboard: {
    label: "Motherboards", title: "Motherboard", suffix: "Prices in Pakistan",
    lead: "Compare AMD and Intel motherboards", detail: " by socket, memory support and price",
    art: styles.boards, photos: [tuf, strix],
  },
  case: {
    label: "PC Cases", title: "Gaming PC Case", suffix: "Prices in Pakistan",
    lead: "Compare gaming PC cases by size", detail: ", airflow and motherboard support",
    art: styles.cases, photos: [flow, sonicC19, sonicBlack, sonicWhite],
  },
  "power-supply": {
    label: "Power Supplies", title: "PC Power Supply", suffix: "Prices in Pakistan",
    lead: "Compare power supplies by wattage", detail: " and efficiency rating",
    art: styles.supplies, photos: [powerSupply],
  },
  accessories: {
    label: "Accessories", title: "Gaming PC Accessories", suffix: "in Pakistan",
    lead: "Browse CPU coolers and ARGB fans", detail: ", plus fan controllers and RAM covers",
    art: styles.accessories, photos: [infinityFan, gamexCooler, ramCover, rowFan],
  },
  "gaming-monitor": {
    label: "Gaming Monitors", title: "Gaming Monitor", suffix: "Prices in Pakistan",
    lead: "Compare gaming monitors", detail: " by screen size, resolution and refresh rate",
    art: styles.monitors, photos: [monitorBack, monitor],
  },
};

const names = { processors: "Processors", ram: "RAM", storage: "Storage" };
type BannerProps = { count: number; category: keyof typeof names | keyof typeof hardware };

export function CategoryBanner({ count, category }: BannerProps) {
  const isRam = category === "ram";
  const isStorage = category === "storage";
  const banner = category === "processors" || isRam || isStorage
    ? { label: names[category] }
    : hardware[category];
  const item = "photos" in banner ? banner : null;
  const variant = item ? styles.hardware : isStorage ? styles.storage : isRam ? styles.ram : "";
  return (
    <section className={[styles.mast, variant].filter(Boolean).join(" ")} aria-labelledby="pageTitle">
      <div aria-hidden="true" className={styles.artwork}>
        <div className={styles.slants} />
        <div className={styles.dots} />
        <svg className={styles.traces} viewBox="0 0 930 250" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gx-cpu-fade" gradientUnits="userSpaceOnUse" x1="4" y1="0" x2="900" y2="0"><stop stopColor="#997e80" stopOpacity="0"/><stop offset=".36" stopColor="#ff9f9c" stopOpacity=".38"/><stop offset=".55" stopColor="#ffb1ac" stopOpacity=".15"/><stop offset="1" stopColor="#e85a56" stopOpacity=".55"/></linearGradient><pattern id="gx-cpu-pins" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1" fill="#ece6ef" opacity=".28"/></pattern>
        <g id="gx-cpu-board" stroke="url(#gx-cpu-fade)" strokeWidth="1.2">
          <path d="M40 23h186l83 83h158l56-56h184l26-26h158M25 33h197l83 83h164l56-56h190l26-26h200M10 43h208l84 84h170l58-58h192l24-24h199"/>
          <path d="M105 54h104l84 84h160m115-56h164l24-24h142M10 64h194l89 89h130m228-24h165l56-56h60M8 74h191l91 91h80m330-67h96l39-39"/>
          <path d="M10 129h195l73 73h112l21-21h179m90-30h100l31 31h120M4 139h196l73 73h121l22-22h132m96-32h121l36 36h129M29 149h165l73 73h130l23-23h95m149-32h94l38 38h153"/>
          <path d="M28 159h158l71 71m460-114h97l35-35h60m-238 22h99l27-27m-130 102h85l40 40h84M29 94h114l26 26h38m-38 94h52l35 36m397-59h84l51 51h150M6 235h126l26-26h29"/>
          <path d="M173 0l70 0 79 79h34m-316-67h198l83 82h56m-115-96 54 54h93m199 88h180l32 32h80m-126-32h56l17-17h63"/>
        </g></defs>
        <use href="#gx-cpu-board"/>
          <path fill="url(#gx-cpu-pins)" d="M305 0h92v44h-92zM677 217h83v33h-83zM875 93h55v59h-55zM118 164h47v40h-47z"/>
        <g fill="#ff5352">
          <circle cx="293" cy="138" r="2.2"/>
          <circle cx="356" cy="79" r="2.4"/>
          <circle cx="290" cy="165" r="2.6"/>
          <circle cx="377" cy="94" r="2.3"/>
          <circle cx="796" cy="98" r="2.4"/>
          <circle cx="816" cy="129" r="2.6"/>
          <circle cx="849" cy="81" r="2.6"/>
          <circle cx="207" cy="120" r="2.2"/>
          <circle cx="257" cy="230" r="2"/>
          <circle cx="835" cy="59" r="2.6"/>
          <circle cx="788" cy="242" r="2.6"/>
          <circle cx="900" cy="172" r="2"/>
        </g>
      </svg>
      </div>
      <div className={styles.heroInner}>
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <Link href="/"><House aria-hidden="true" strokeWidth={1.9} /> Home</Link>
          <ChevronRight aria-hidden="true" strokeWidth={1.9} />
          <Link href="/#products">Products</Link>
          <ChevronRight aria-hidden="true" strokeWidth={1.9} />
          <span aria-current="page">{banner.label}</span>
        </nav>
        {item ? (
          <>
            <h1 id="pageTitle">{item.title} <span>{item.suffix}</span></h1>
            <p>{item.lead}<span className={styles.longSummary}>{item.detail}</span>.</p>
          </>
        ) : isStorage ? (
          <>
            <h1 id="pageTitle">SSD and NVMe <span>Prices in Pakistan</span></h1>
            <p>
              Compare Gen 3 and Gen 4 NVMe SSDs
              <span className={styles.longSummary}> by capacity and price</span>.
            </p>
          </>
        ) : isRam ? (
          <>
            <h1 id="pageTitle"><span className={styles.desktopWord}>Desktop </span>RAM Prices <span>in Pakistan</span></h1>
            <p>
              Compare new and used DDR4 RAM
              <span className={styles.longSummary}> by capacity, speed and price</span>.
            </p>
          </>
        ) : (
          <>
            <h1 id="pageTitle">Processor Prices <span>in Pakistan</span></h1>
            <p>
              Compare AMD Ryzen and Intel Core CPUs
              <span className={styles.longSummary}> by price, cores and clock speed</span>.
            </p>
          </>
        )}
        <div className={styles.actions}>
          <Link
            href="/#products"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-brand-soft"
          >
            <ArrowLeft className="h-4 w-4" />
            All Products
          </Link>

          <span className="rounded-xl border border-brand/10 bg-[#fff8f8] px-4 py-3 text-xs font-bold text-slate-600">
            {count}{" "}
            {count === 1
              ? "Product"
              : "Products"}
          </span>
        </div>
        {item ? (
          <div
            className={[styles.hardwareArt, item.art, item.photos.length > 2 && styles.lineup].filter(Boolean).join(" ")}
            aria-hidden="true"
          >
            {item.photos.map(photo => (
              <Image key={photo.src} alt="" src={photo} unoptimized loading="eager" />
            ))}
          </div>
        ) : isStorage ? (
          <div className={styles.drives} aria-hidden="true">
            <Image className={styles.sataHdd} alt="" src={sataHdd} unoptimized loading="eager" />
            <div className={styles.nvme}>
              <Image alt="" src={nvme} unoptimized loading="eager" />
            </div>
          </div>
        ) : isRam ? (
          <div className={styles.modules} aria-hidden="true">
            <Image className={styles.ramBack} alt="" src={ddr4} unoptimized loading="eager" />
            <Image className={styles.ramFront} alt="" src={ddr4} unoptimized loading="eager" />
          </div>
        ) : (
          <div className={styles.chips} aria-hidden="true">
            <Image className={styles.intelCPU} alt="" src={intel} unoptimized loading="eager" />
            <Image className={styles.amdCPU} alt="" src={amd} unoptimized loading="eager" />
          </div>
        )}
      </div>
    </section>
  );
}
