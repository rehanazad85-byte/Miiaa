"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "./MainNavigation";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return <>
    <button className="icon-button mobile-menu-button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu /></button>
    {open && <div className="drawer-backdrop" onClick={() => setOpen(false)} />}
    <aside className={`drawer ${open ? "drawer--open" : ""}`} aria-hidden={!open}>
      <div className="drawer__top"><span className="wordmark">Miiaa</span><button className="icon-button" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
      <nav aria-label="Mobile navigation">{navLinks.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<span>→</span></Link>)}</nav>
      <p>Beautifully considered furniture for restful rooms.</p>
    </aside>
  </>;
}
