import Link from "next/link";
import { getLang } from "@/lib/lang";

export default async function NotFound() {
  const { t } = await getLang();
  return <div className="wrap page"><div className="page-head"><h1>{t.notFound}</h1></div><div className="empty"><p>{t.notFoundBody}</p><Link href="/shop" className="button">{t.allJewelry}</Link></div></div>;
}
