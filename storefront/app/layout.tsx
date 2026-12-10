import type { Metadata } from "next";
import { Amiri, Cormorant_Garamond, Jost, Tajawal } from "next/font/google";
import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { Header } from "@/components/Header";
import { Icon, type IconName } from "@/components/Icon";
import { LanguageProvider, LanguageSwitch } from "@/components/Language";
import { endOfDay, getSettings, isUpcoming } from "@/lib/api";
import { HTML_LANG, fill } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });
const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--font-amiri", preload: false });
const tajawal = Tajawal({ subsets: ["arabic", "latin"], weight: ["400", "500", "700"], variable: "--font-tajawal", preload: false });

// Prices, stock and settings change at any time, so every page is rendered on request.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getLang();
  return { title: { default: t.metaTitle, template: "%s | Orbelle" }, description: t.metaDescription };
}

const FOOTER_LINKS = [
  ["/suivi", "/info/livraison", "/info/retours", "/info/tailles", "/info/contact"],
  ["/info/histoire", "/info/atelier", "/info/entretien", "/info/journal"],
  ["/info/livraison", "/info/livraison", "/info/livraison"],
];
const LEGAL_LINKS = ["/info/confidentialite", "/info/conditions", "/info/accessibilite", "/info/plan"];

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang, t } = await getLang();
  // The frame still renders when the API is down; the page inside shows the error.
  const settings = await getSettings().catch(() => null);
  const h = t.home;
  const whatsapp = settings?.whatsapp ? `https://wa.me/${settings.whatsapp}` : null;
  const social: [IconName, string, string | null][] = [
    ["instagram", "Instagram", settings?.instagram || null],
    ["tiktok", "TikTok", settings?.tiktok || null],
    ["facebook", "Facebook", settings?.facebook || null],
    ["chat", "WhatsApp", whatsapp ?? "/info/contact"],
  ];

  return (
    <html lang={HTML_LANG[lang]} dir={lang === "tn" ? "rtl" : "ltr"} data-lang={lang} data-scroll-behavior="smooth" className={`${cormorant.variable} ${jost.variable} ${amiri.variable} ${tajawal.variable}`}>
      <body id="top">
        <LanguageProvider lang={lang}>
          <a href="#main" className="skip">{t.skip}</a>
          {settings && isUpcoming(settings.offerEnds) && (
            <div className="announce">
              <span className="announce-text">{fill(h.ann, { x: settings.freeDeliveryFrom })}</span>
              <span className="announce-ends">{h.ends} <Countdown until={endOfDay(settings.offerEnds)} day={t.day} /></span>
              <Link href="/shop?sale=true">{h.annLink}</Link>
            </div>
          )}
          <div className="utility">
            <div className="wrap">
              <div className="utility-links">
                <Link href="/guide">{h.uGift}</Link>
                <Link href="/info/atelier">{h.uVisit}</Link>
                <Link href="/info/contact">{h.uHelp}</Link>
                <a href={whatsapp ?? "/info/contact"} className="utility-wa">{h.uWa}</a>
              </div>
              <LanguageSwitch />
            </div>
          </div>
          <Header />
          <main id="main">{children}</main>
          <footer className="footer">
            <div className="wrap footer-columns">
              {h.foot.map(([title, links], column) => (
                <div key={title}>
                  <h2>{title}</h2>
                  {links.map((label, i) => <Link key={label} href={FOOTER_LINKS[column][i]}>{label}</Link>)}
                </div>
              ))}
              <div>
                <h2>{h.follow}</h2>
                <div className="social">
                  {social.map(([icon, label, href]) => href && <a key={icon} href={href} aria-label={label}><Icon name={icon} size={18} /></a>)}
                </div>
              </div>
            </div>
            <div className="wrap footer-end">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="footer-logo" src="/logo/orbelle-text-only-white.svg" alt="Orbelle" width={1317} height={317} />
              <div>{h.legal.map((label, i) => <Link key={label} href={LEGAL_LINKS[i]}>{label}</Link>)}</div>
              <a href="#top">{h.top} ↑</a>
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
