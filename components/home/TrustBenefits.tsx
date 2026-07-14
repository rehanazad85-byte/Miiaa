import { CreditCard, LockKeyhole, Moon, Star, Truck } from "lucide-react";

const benefits = [
  [Truck,"Free delivery","On orders over £299"], [Moon,"60-night comfort guarantee","For eligible mattresses"],
  [CreditCard,"0% finance","Spread the cost"], [LockKeyhole,"Secure checkout","Shop with confidence"], [Star,"Rated Excellent","Customer rating placeholder"],
] as const;
export function TrustBenefits() { return <section className="trust shell" aria-label="Reasons to shop with Miiaa">{benefits.map(([Icon,title,text]) => <div key={title}><Icon /><span><strong>{title}</strong><small>{text}</small></span></div>)}</section>; }
