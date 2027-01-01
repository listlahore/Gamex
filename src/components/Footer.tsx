import type {
  ComponentType,
} from "react";

import {
  ChevronsUp,
  Cpu,
  Gpu,
  Headphones,
  Link as LinkIcon,
  Truck,
  Mail,
  MapPin,
  Phone,
  Zap,
} from "lucide-react";

import {
  FaDiscord,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaTwitch,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

import type { PublicCategory } from "@/components/Products";
import styles from "./Footer.module.css";
import gamexLogo from "@/app/logo.png";
import { POLICY_PATH } from "@/lib/gamex-commerce";

/* =========================================================
   TYPES
   ========================================================= */

export type FooterContent = {
  brandText: string;
  brandHref: string;

  logoImage: string;
  logoAlt: string;

  description: string;

  navigationHeading: string;
  contactHeading: string;

  email: string;
  phone: string;
  address: string;

  ctaText: string;
  ctaHref: string;
  ctaVisible: boolean;

  copyrightText: string;

  backToTopText: string;
  backToTopHref: string;

  isVisible: boolean;
};

export type PublicFooterLink = {
  id:
    | number
    | string;

  label: string;
  href: string;
};

export type PublicFooterSocialLink = {
  id:
    | number
    | string;

  platform: string;
  url: string;
};

/* =========================================================
   DEFAULT FOOTER CONTENT
   ========================================================= */

export const DEFAULT_FOOTER_CONTENT: FooterContent = {
  brandText:
    "GAMEX",

  brandHref:
    "#home",

  logoImage:
    "",

  logoAlt:
    "Gamex",

  description:
    "Premium gaming hardware for players who refuse to lose. Custom PCs, GPUs, RAM, processors and pro accessories — built to win.",

  navigationHeading:
    "Navigate",

  contactHeading:
    "Get in touch",

  email:
    "hello@gamex.gg",

  phone:
    "0303-6009123",

  address:
    "17-A Divine Garden Lahore",

  ctaText:
    "Start Your Build",

  ctaHref:
    "#contact",

  ctaVisible:
    true,

  copyrightText:
    "© {year} Gamex. All rights reserved. Play hard.",

  backToTopText:
    "Back to top",

  backToTopHref:
    "#home",

  isVisible:
    true,
};

/* =========================================================
   DEFAULT FOOTER LINKS
   ========================================================= */

export const DEFAULT_FOOTER_LINKS: PublicFooterLink[] = [
  {
    id:
      "default-footer-home",

    label:
      "Home",

    href:
      "#home",
  },

  {
    id:
      "default-footer-products",

    label:
      "Products",

    href:
      "#products",
  },

  {
    id:
      "default-footer-builds",

    label:
      "Custom Builds",

    href:
      "#builds",
  },

  {
    id:
      "default-footer-features",

    label:
      "Why Gamex",

    href:
      "#features",
  },

  {
    id:
      "default-footer-blog",

    label:
      "Blog",

    href:
      "#blog",
  },

  {
    id:
      "default-footer-contact",

    label:
      "Contact",

    href:
      "#contact",
  },
];

/* =========================================================
   DEFAULT SOCIAL LINKS
   ========================================================= */

export const DEFAULT_FOOTER_SOCIAL_LINKS: PublicFooterSocialLink[] =
  [
    {
      id:
        "default-footer-x",

      platform:
        "x",

      url:
        "#home",
    },

    {
      id:
        "default-footer-instagram",

      platform:
        "instagram",

      url:
        "#home",
    },

    {
      id:
        "default-footer-youtube",

      platform:
        "youtube",

      url:
        "#home",
    },

    {
      id:
        "default-footer-twitch",

      platform:
        "twitch",

      url:
        "#home",
    },
  ];

/* =========================================================
   SOCIAL ICONS
   ========================================================= */

type SocialIconComponent =
  ComponentType<{
    className?: string;
  }>;

const SOCIAL_ICONS:
  Record<
    string,
    SocialIconComponent
  > = {
    instagram:
      FaInstagram,

    tiktok:
      FaTiktok,

    facebook:
      FaFacebookF,

    youtube:
      FaYoutube,

    x:
      FaXTwitter,

    twitter:
      FaXTwitter,

    twitch:
      FaTwitch,

    discord:
      FaDiscord,

    whatsapp:
      FaWhatsapp,

    linkedin:
      FaLinkedinIn,
  };

/* =========================================================
   SOCIAL LABELS
   ========================================================= */

const SOCIAL_LABELS:
  Record<
    string,
    string
  > = {
    instagram:
      "Instagram",

    tiktok:
      "TikTok",

    facebook:
      "Facebook",

    youtube:
      "YouTube",

    x:
      "X",

    twitter:
      "X",

    twitch:
      "Twitch",

    discord:
      "Discord",

    whatsapp:
      "WhatsApp",

    linkedin:
      "LinkedIn",
  };

const shortcuts = [
  { slug: "graphics-cards", label: "Graphics Cards", Icon: Gpu },
  { slug: "processors", label: "CPU", Icon: Cpu },
  { slug: "accessories", label: "Accessories", Icon: Headphones },
];

function externalProps(href: string) {
  return /^https?:\/\//i.test(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

// Match the site's absolute and relative URLs without duplicating an admin link.
function localPath(href: string) {
  return href.trim().replace(/^https?:\/\/(?:www\.)?gamex\.pk\//i, "/")
    .split(/[?#]/)[0].replace(/\/+$/, "");
}

function footerNavigation(categories: readonly PublicCategory[], links: PublicFooterLink[]) {
  const visible = new Set(categories.map(category => category.id));
  const ownedPaths = new Set(shortcuts.map(({ slug }) => `/category/${slug}`));
  const policy = links.find(link => localPath(link.href) === POLICY_PATH);
  const extra = links.filter(({ href }) => {
    const path = localPath(href);
    return path !== POLICY_PATH && !ownedPaths.has(path);
  });

  return [
    ...shortcuts.filter(({ slug }) => visible.has(slug))
      .map(({ slug, label, Icon }) => ({ href: `/category/${slug}`, label, Icon })),
    ...extra.map(link => ({ ...link, Icon: LinkIcon })),
    { href: POLICY_PATH, label: policy?.label || "Delivery & Returns", Icon: Truck },
  ];
}

function CircuitPattern() {
  return (
    <div className={styles.pattern} aria-hidden="true">
      <svg fill="none" viewBox="0 0 324 244" preserveAspectRatio="xMaxYMid slice">
       <defs>
        <pattern width="8" height="8" id="gx-footer-pins" patternUnits="userSpaceOnUse"><circle cx="1.75" cy="1.75" r=".72" fill="#faaeae" opacity=".48"/></pattern>
        <linearGradient id="gx-footer-trace" x1="0" x2="1" y1=".5" y2=".5"><stop stopColor="#fb8c8c" stopOpacity=".15"/><stop offset="1" stopColor="#ee6666" stopOpacity=".63"/></linearGradient>
       </defs>
       <path d="M247 0h77v244H50z" fill="url(#gx-footer-pins)" opacity=".68"/>
       <g stroke="url(#gx-footer-trace)" strokeWidth=".9">
         <path d="M317 -14l-93 93h-53l-46 46H44M302 -12l-83 83h-52l-46 46H78M282 -9l-72 72h-47l-46 46H93"/>
         <path d="M332 26l-67 67h-37l-72 72H79L0 244M336 31l-70 70h-34l-72 72h-42L39 252M337 38l-71 71h-30l-72 72h-42L57 246"/>
         <path d="M337 71l-106 106h-29l-80 80M331 94l-91 91h-34l-65 65M337 104l-89 89h-38l-63 63M336 153l-61 61h-51l-34 34M340 157l-65 65h-46l-29 29"/>
       </g>
       <g fill="#ff5757"><circle cx="93" cy="109" r="2.4"/><circle cx="78" cy="117" r="2.4"/><circle cx="44" cy="125" r="2.4"/><circle cx="266" cy="101" r="2.3"/><circle cx="240" cy="185" r="2.4"/><circle cx="164" cy="181" r="2.4"/><circle cx="275" cy="222" r="2.3"/></g>
      </svg>
    </div>
  );
}

function SocialLink({ social }: { social: PublicFooterSocialLink }) {
  const platform = social.platform.trim().toLowerCase();
  if (!Object.hasOwn(SOCIAL_ICONS, platform)) return null;

  const Icon = SOCIAL_ICONS[platform];
  const label = SOCIAL_LABELS[platform] ?? social.platform;
  const handle = platform === "tiktok"
    ? social.url.match(/^https?:\/\/(?:www\.)?tiktok\.com\/(@[\w.]+)/i)?.[1]
    : undefined;

  return (
    <a href={social.url} className={styles.social} {...externalProps(social.url)}>
      <Icon aria-hidden="true" />
      <span>{label}{handle && <span className={styles.handle}> {handle}</span>}</span>
    </a>
  );
}

export function Footer({
  categories,
  content = DEFAULT_FOOTER_CONTENT,
  links = DEFAULT_FOOTER_LINKS,
  socialLinks = DEFAULT_FOOTER_SOCIAL_LINKS,
}: {
  categories: readonly PublicCategory[];
  content?: FooterContent;
  links?: PublicFooterLink[];
  socialLinks?: PublicFooterSocialLink[];
}) {
  if (!content.isVisible) return null;
  const navigation = footerNavigation(categories, links);
  const logo = content.logoImage?.trim() || gamexLogo.src;
  const copyright = content.copyrightText.replaceAll("{year}", String(new Date().getFullYear()));

  return (
    <footer className={styles.footer} aria-label={content.brandText}>
      <div className={styles.main}>
        <CircuitPattern />
        <div className={`${styles.shell} ${styles.grid}`}>
          <div className={styles.brand}>
            <a href={content.brandHref} className={styles.logo} {...externalProps(content.brandHref)}>
              {/* The admin can supply an external logo URL. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt={content.logoAlt || content.brandText} width={1787} height={880} />
            </a>
            <p>{content.description}</p>
            {content.ctaVisible && (
              <a href={content.ctaHref} className={styles.build} {...externalProps(content.ctaHref)}>
                <Zap size={20} strokeWidth={1.8} aria-hidden="true" />
                <span>{content.ctaText}</span>
              </a>
            )}
          </div>

          <nav className={`${styles.block} ${styles.nav}`} aria-label="Footer navigation">
            <h2>{content.navigationHeading}</h2>
            <div className={styles.links}>
              {navigation.map(({ href, label, Icon }) => (
                <a key={href} href={href} {...externalProps(href)}>
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </nav>

          <section className={`${styles.block} ${styles.contact}`} aria-labelledby="gx-footer-contact">
            <h2 id="gx-footer-contact">{content.contactHeading}</h2>
            <div className={styles.links}>
              {content.email && (
                <a href={`mailto:${content.email}`}>
                  <Mail size={20} strokeWidth={1.8} aria-hidden="true" />
                  <span>{content.email}</span>
                </a>
              )}
              {content.phone && (
                <a href={`tel:${content.phone.replace(/[\s()-]/g, "")}`}>
                  <Phone size={20} strokeWidth={1.8} aria-hidden="true" />
                  <span>{content.phone}</span>
                </a>
              )}
              {socialLinks.map(social => <SocialLink key={social.id} social={social} />)}
              {content.address && (
                <div className={styles.address}>
                  <MapPin size={20} strokeWidth={1.8} aria-hidden="true" />
                  <span>{content.address}</span>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      <div className={styles.legal}>
        <div className={`${styles.shell} ${styles.bottom}`}>
          <p>{copyright}</p>
          <a href={content.backToTopHref} className={styles.top} {...externalProps(content.backToTopHref)}>
            <span>{content.backToTopText}</span>
            <ChevronsUp size={20} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
