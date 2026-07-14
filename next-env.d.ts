import Image from "next/image";
import Link from "next/link";
export function InspirationCard({ title, image }: { title: string; image: string }) { return <Link className="inspiration-card" href="/inspiration"><Image src={image} alt={`${title} inspiration`} fill sizes="(max-width: 700px) 85vw, 33vw" /><span>{title}<b aria-hidden="true">↗</b></span></Link>; }
