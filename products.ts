import { Moon, Percent, Truck } from "lucide-react";

export function PromotionalBar() {
  return <div className="promo" aria-label="Current shopping benefits">
    <span><Truck /> Free delivery on orders over £299</span>
    <span><Moon /> 60-night comfort guarantee</span>
    <span><Percent /> 0% finance available</span>
  </div>;
}
