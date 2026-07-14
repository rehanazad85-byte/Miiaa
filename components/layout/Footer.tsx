import Link from "next/link";

const groups = {
  Shop: [["Beds","/beds"],["Mattresses","/mattresses"],["Bedroom Furniture","/bedroom-furniture"],["Offers","/offers"]],
  Help: [["Delivery","/advice"],["Returns","/advice"],["FAQs","/advice"],["Finance","/advice"]],
  About: [["About Miiaa","/about"],["Our Craftsmanship","/about"],["Reviews","/about"],["Contact Us","/contact"]],
  Follow: [["Instagram","/contact"],["TikTok","/contact"],["Pinterest","/contact"],["Facebook","/contact"]],
};

export function Footer() { return <footer className="footer"><div className="shell footer__top"><div className="footer-intro"><Link href="/" className="wordmark">Miiaa</Link><p>Quiet luxury for the most important room in your home.</p></div>{Object.entries(groups).map(([heading, links]) => <div key={heading}><h2>{heading}</h2>{links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</div>)}</div><div className="shell footer__bottom"><span>© {new Date().getFullYear()} Miiaa</span><div><Link href="/about">Privacy Policy</Link><Link href="/about">Terms and Conditions</Link><Link href="/about">Cookie Policy</Link></div></div></footer>; }
