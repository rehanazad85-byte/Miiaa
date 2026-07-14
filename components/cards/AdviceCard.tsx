import { ArrowRight } from "lucide-react";
import Link from "next/link";
export function AdviceCard({ title, number }: { title: string; number: string }) { return <Link href="/advice" className="advice-card"><span>{number}</span><h3>{title}</h3><ArrowRight /></Link>; }
