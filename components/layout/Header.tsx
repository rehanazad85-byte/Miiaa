import { Heart, Search, ShoppingBag, UserRound } from "lucide-react";
import Link from "next/link";
import { MainNavigation } from "./MainNavigation";
import { MobileNavigation } from "./MobileNavigation";

const actionLinks = [
  { href: "/account", label: "Account", Icon: UserRound }, { href: "/wishlist", label: "Wishlist", Icon: Heart }, { href: "/basket", label: "Basket", Icon: ShoppingBag },
];

export function Header() {
  return <header className="site-header">
    <div className="header-main shell">
      <MobileNavigation />
      <Link className="wordmark" href="/" aria-label="Miiaa home">Miiaa</Link>
      <form className="search" action="/search"><input name="q" type="search" aria-label="Search products" placeholder="Search for beds, mattresses and more…" /><button aria-label="Search"><Search /></button></form>
      <div className="header-actions">{actionLinks.map(({ href, label, Icon }) => <Link href={href} key={href}><Icon /><span>{label}</span></Link>)}</div>
    </div>
    <div className="mobile-search shell"><form className="search" action="/search"><input name="q" type="search" aria-label="Search products" placeholder="Search for beds, mattresses and more…" /><button aria-label="Search"><Search /></button></form></div>
    <MainNavigation />
  </header>;
}
