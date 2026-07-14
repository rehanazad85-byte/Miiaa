import Link from "next/link";

export function SectionHeading({ title, eyebrow, link }: { title: string; eyebrow?: string; link?: string }) {
  return <div className="section-heading">
    <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>
    {link && <Link href={link}>View all <span aria-hidden="true">→</span></Link>}
  </div>;
}
