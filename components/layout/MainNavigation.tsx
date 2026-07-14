import Link from "next/link";

export const navLinks = [
  { label: "Beds", href: "/beds" }, { label: "Mattresses", href: "/mattresses" },
  { label: "Bedroom Furniture", href: "/bedroom-furniture" }, { label: "Inspiration", href: "/inspiration" },
  { label: "Advice", href: "/advice" }, { label: "Offers", href: "/offers" },
];

export function MainNavigation() { return <nav className="main-nav" aria-label="Main navigation">{navLinks.map(item => <Link href={item.href} key={item.href}>{item.label}</Link>)}</nav>; }
