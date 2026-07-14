import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PromotionalBar } from "@/components/layout/PromotionalBar";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-serif", weight: ["400","500","600"] });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });
export const metadata: Metadata = { title: { default: "Miiaa | Beautiful Bedrooms", template: "%s | Miiaa" }, description: "Premium beds, mattresses and bedroom furniture for calm, considered homes." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en-GB"><body className={`${serif.variable} ${sans.variable}`}><PromotionalBar /><Header /><main>{children}</main><Footer /></body></html>; }
