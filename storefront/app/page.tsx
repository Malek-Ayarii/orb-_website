import Image from "next/image";
import Link from "next/link";
import { GiftRail } from "@/components/GiftRail";
import { HeroSlider, type Slide } from "@/components/HeroSlider";
import { Icon, type IconName } from "@/components/Icon";
import { Newsletter } from "@/components/Newsletter";
import { getProducts, getSettings, isUpcoming } from "@/lib/api";
import { arabicMonths, fill, longDate } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

// Each promo becomes a slide after the hero: its photo, the colour band it fades into, and where its subject sits.
const PROMOS = [
  { category: "packs", photo: "promo-packs", field: "var(--terracotta)", tone: "dark", focus: "60% 50%" },
  { category: "bagues", photo: "promo-rings", field: "var(--line)", tone: "light", focus: "55% 50%" },
  { category: "boucles", photo: "promo-earrings", field: "#d9c9bf", tone: "light", focus: "70% 30%" },
] as const;
const CATEGORIES = [["bagues", "cat-rings"], ["colliers", "cat-necklaces"], ["boucles", "cat-earrings"], ["packs", "cat-packs"]];
const WANTED = [["hearts", "mw-hearts"], ["hoops", "mw-hoops"], ["layering", "mw-layering"]];
const SERVICES: [IconName, string][] = [["cash", "/info/livraison"], ["chat", ""], ["shield", "/info/atelier"], ["star", "/info/livraison"]];

export default async function Home() {
  const [{ lang, t }, settings] = await Promise.all([getLang(), getSettings()]);
  const gifts = (tag: string) => getProducts(`tag=${tag}&maxPrice=${settings.giftLimit}&size=12`);
  const [her, him] = await Promise.all([gifts("her"), gifts("him")]);
  const h = t.home;
  const ticker = [...h.ticker, ...h.ticker, ...h.ticker, ...h.ticker];
  const slides: Slide[] = [
    { title: h.heroTitle, sub: h.heroSub, image: "/photos/hero.webp", field: "#0f0f11", tone: "dark", focus: "50% 25%",
      actions: [{ label: h.heroCta, href: "/shop" }, { label: h.heroCta2, href: "/shop?category=packs" }] },
    ...h.promos.map(([, title, sub], i) => ({
      title, sub, image: `/photos/${PROMOS[i].photo}.webp`, field: PROMOS[i].field, tone: PROMOS[i].tone, focus: PROMOS[i].focus,
      actions: [{ label: h.shop, href: `/shop?category=${PROMOS[i].category}` }],
    })),
  ];
  const whatsapp = settings.whatsapp ? `https://wa.me/${settings.whatsapp}` : null;
  // Advice on WhatsApp needs a number, and a warranty of 0 months means none is promised.
  const services = h.services
    .map(([title, sub], i) => ({ title, sub, icon: SERVICES[i][0], href: i === 1 ? whatsapp : SERVICES[i][1] }))
    .filter((s, i): s is typeof s & { href: string } => !!s.href && (i !== 2 || settings.warrantyMonths > 0));

  return (
    <>
      <HeroSlider slides={slides} />

      <div className="ticker" aria-hidden="true">
        <div className="ticker-line">{[0, 1].map((half) => <span key={half}>{ticker.map((text, i) => <span key={i}>{text}<i>✦</i></span>)}</span>)}</div>
      </div>

      {isUpcoming(settings.orderBefore) && (
        <section className="wrap cutoff-wrap">
          <Link href="/info/livraison" className="cutoff">
            <span className="cutoff-main">
              <Icon name="truck" size={34} />
              <span><span className="cutoff-title">{fill(h.cutTitle, { date: longDate(settings.orderBefore, lang) })}</span><span className="cutoff-sub">{h.cutSub}</span></span>
            </span>
            <span className="text-link">{h.cutLink}</span>
          </Link>
        </section>
      )}

      <section className="wrap gifts">
        <GiftRail title={fill(h.giftsTitle, { x: settings.giftLimit })} her={her.items} him={him.items} />
      </section>

      <section className="wrap categories">
        <h2>{h.catTitle}</h2>
        <div className="category-grid">
          {h.cats.map((label, i) => (
            <Link key={label} href={`/shop?category=${CATEGORIES[i][0]}`}>
              <div className="photo category-photo"><Image src={`/photos/${CATEGORIES[i][1]}.webp`} alt="" fill sizes="(max-width: 600px) 50vw, 310px" /></div>
              {label}
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap feature-wrap">
        <div className="feature">
          <div className="feature-photo photo"><Image src="/photos/guide.webp" alt="" fill sizes="(max-width: 960px) 100vw, 680px" /></div>
          <div className="feature-text">
            <span className="eyebrow">{h.guideEyebrow}</span>
            <h2>{h.guideTitle}</h2>
            <p>{h.guideBody}</p>
            <Link href="/guide" className="button">{h.explore}</Link>
          </div>
        </div>
      </section>

      <section className="wrap wanted">
        <div className="wanted-head"><h2>{h.mwTitle}</h2><p>{h.mwIntro}</p></div>
        <div className="wanted-grid wanted-grid-3">
          {h.mw.map((label, i) => (
            <Link key={label} href={`/shop?tag=${WANTED[i][0]}`} className="photo">
              <Image src={`/photos/${WANTED[i][1]}.webp`} alt="" fill sizes="(max-width: 700px) 100vw, 420px" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          {services.map(({ title, sub, icon, href }) => (
            <Link key={title} href={href}>
              <span className="service-icon"><Icon name={icon} size={20} /></span>
              <span><b>{fill(title, { x: lang === "ar" ? arabicMonths(settings.warrantyMonths) : settings.warrantyMonths })}</b><span>{sub}</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap newsletter">
        <h2>{h.nlTitle}</h2>
        <p>{h.nlSub}</p>
        <Newsletter />
      </section>
    </>
  );
}
