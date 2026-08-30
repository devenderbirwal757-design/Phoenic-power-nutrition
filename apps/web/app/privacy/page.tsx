import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy | Phoenix Power Nutrition" };

export default function PrivacyPage() {
  return <main className="site-container min-h-screen py-32"><p className="eyebrow">Legal</p><h1 className="section-title">Privacy policy</h1><p className="mt-6 max-w-2xl text-base leading-7 text-[color:var(--brand-text-muted)]">This placeholder will be replaced with Phoenix Power Nutrition’s approved privacy policy before production launch.</p><Link className="button button-secondary mt-8" href="/">Return home</Link></main>;
}
