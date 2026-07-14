import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";

const pages: Record<string, { title: string; copy: string; kicker: string }> = {
  beds: { title: "Beds", kicker: "The Miiaa collection", copy: "Beautifully upholstered beds, designed around comfort, proportion and lasting style." },
  mattresses: { title: "Mattresses", kicker: "Rest, considered", copy: "Discover supportive comfort for every kind of sleeper." },
  "bedroom-furniture": { title: "Bedroom furniture", kicker: "Complete the room", copy: "Quietly elegant storage and finishing pieces for a calmer bedroom." },
  inspiration: { title: "Bedroom inspiration", kicker: "The Miiaa edit", copy: "Thoughtful spaces, tactile palettes and ideas to make your bedroom feel complete." },
  advice: { title: "Expert advice", kicker: "Buy with confidence", copy: "Clear, practical guidance to help you find the right bed, mattress and furniture." },
  offers: { title: "Offers", kicker: "Considered value", copy: "Seasonal edits and selected pieces at exceptional prices." },
  about: { title: "About Miiaa", kicker: "Our story", copy: "We believe the room where every day begins and ends deserves special attention." },
  contact: { title: "Contact us", kicker: "We are here to help", copy: "Our friendly team will be ready to help with products, delivery and your order." },
  search: { title: "Search", kicker: "Find your favourite", copy: "Product search will be introduced in a future milestone." },
  account: { title: "Your account", kicker: "Welcome to Miiaa", copy: "Customer accounts will be introduced with the commerce milestone." },
  wishlist: { title: "Your wishlist", kicker: "Saved for later", copy: "Wishlist functionality will be introduced in a future milestone." },
  basket: { title: "Your basket", kicker: "Your selection", copy: "Basket and secure checkout functionality will be introduced in a future milestone." },
};

export function generateStaticParams() { return Object.keys(pages).map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; return { title: pages[slug]?.title ?? "Page" }; }
export default async function PlaceholderPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const page = pages[slug]; if (!page) notFound(); return <section className="placeholder-page"><Image src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=2000&q=85" alt="Calm, neutral Miiaa bedroom interior" fill priority /><div className="placeholder-page__veil"/><div className="placeholder-page__copy"><p className="eyebrow">{page.kicker}</p><h1>{page.title}</h1><p>{page.copy}</p><Button href="/">Return home <ArrowRight /></Button></div></section>; }
