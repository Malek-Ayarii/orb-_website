import type { Metadata } from "next";
import { BagView } from "@/components/BagView";
import { getSettings } from "@/lib/api";
import { getLang } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getLang()).t.home.cart };
}

export default async function Bag() {
  return <BagView terms={await getSettings()} />;
}
