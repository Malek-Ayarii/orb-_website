import Image from "next/image";
import Link from "next/link";
import { GiftRail } from "@/components/GiftRail";
import { Icon, type IconName } from "@/components/Icon";
import { Newsletter } from "@/components/Newsletter";
import { getProducts, getSettings, isUpcoming } from "@/lib/api";
import { fill, longDate } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

const PROMOS = [["packs", "promo-packs"], ["bagues", "promo-rings"], ["boucles", "promo-earrings"]];
const CATEGORIES = [["bagues", "cat-rings"], ["colliers", "cat-necklaces"], ["boucles", "cat-earrings"], ["packs", "cat-packs"]];
const WANTED = [["hearts", "mw-hearts"], ["hoops", "mw-hoops"], ["layering", "mw-layering"], ["initials", "mw-initials"]];
const SERVICES: [IconName, string][] = [["cash", "/info/livraison"], ["chat", "/info/contact"], ["shield", "/info/atelier"], ["star", "/info/atelier"]];

export default async function Home() {
  const [{ lang, t }, settings] = await Promise.all([getLang(), getSettings()]);
  const gifts = (tag: string) => getProducts(`tag=${tag}&maxPrice=${settings.giftLimit}&size=12`);
  const [her, him] = await Promise.all([gifts("her"), gifts("him")]);
  const h = t.home;
  const ticker = [...h.ticker, ...h.ticker, ...h.ticker, ...h.ticker];

  return (
    <>
      <section className="wrap hero-wrap">
        <div className="hero">
          <div className="hero-text">
            <span className="eyebrow">{h.heroEyebrow}</span>
            <h1>{h.heroTitle}</h1>
            <p>{h.heroSub}</p>
            <div className="hero-actions">
              <Link href="/shop" className="button button-light">{h.heroCta}</Link>
              <Link href="/shop?category=packs" className="button button-ghost">{h.heroCta2}</Link>
            </div>
          </div>
          <div className="hero-photo"><Image src="/photos/hero.webp" alt="" fill preload sizes="(max-width: 960px) 100vw, 730px" quality={75} /></div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-line">{[0, 1].map((half) => <span key={half}>{ticker.map((text, i) => <span key={i}>{text}<i>✦</i></span>)}</span>)}</div>
      </div>

      <section className="wrap promos">
        {h.promos.map(([eyebrow, title, sub], i) => (
          <Link key={title} href={`/shop?category=${PROMOS[i][0]}`} className="promo">
            <div className="photo promo-photo"><Image src={`/photos/${PROMOS[i][1]}.webp`} alt="" fill sizes="(max-width: 700px) 100vw, 420px" /></div>
            <div className="promo-text">
              <span className="eyebrow">{eyebrow}</span>
              <span className="promo-title">{title}</span>
              <span className="promo-sub">{sub}</span>
              <span className="text-link">{h.shop}</span>
            </div>
          </Link>
        ))}
      </section>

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
        <div className="wanted-grid">
          {h.mw.map((label, i) => (
            <Link key={label} href={`/shop?tag=${WANTED[i][0]}`} className="photo">
              <Image src={`/photos/${WANTED[i][1]}.webp`} alt="" fill sizes="(max-width: 700px) 50vw, 310px" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          {h.services.map(([title, sub], i) => (
            <Link key={title} href={SERVICES[i][1]}>
              <span className="service-icon"><Icon name={SERVICES[i][0]} size={20} /></span>
              <span><b>{fill(title, { x: settings.warrantyMonths })}</b><span>{sub}</span></span>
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
