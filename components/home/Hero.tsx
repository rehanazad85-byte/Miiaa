import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Hero() { return <section className="hero"><Image src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=90" alt="Serene neutral bedroom with an upholstered bed" fill priority sizes="100vw" /><div className="hero__veil" /><div className="shell hero__content"><p className="eyebrow">The new collection</p><h1>Sleep beautifully.<br />Live beautifully.</h1><p>Luxury beds and bedroom furniture designed to transform the room you spend a third of your life in.</p><div><Button href="/beds">Shop Beds</Button><Button href="/inspiration" variant="secondary">Explore Inspiration</Button></div></div></section>; }
