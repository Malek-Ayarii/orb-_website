import "server-only";
import { cookies } from "next/headers";
import { dictionary, toLang } from "./i18n";

/** The visitor's language, remembered in a cookie. French until they choose. */
export async function getLang() {
  const lang = toLang((await cookies()).get("lang")?.value);
  return { lang, t: dictionary(lang) };
}
