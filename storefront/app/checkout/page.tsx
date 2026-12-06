import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";
import { getSettings } from "@/lib/api";
import { getLang } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getLang()).t.checkout };
}

export default async function Checkout() {
  return <CheckoutForm terms={await getSettings()} />;
}
