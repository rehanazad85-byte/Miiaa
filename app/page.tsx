import { AdviceCard } from "@/components/cards/AdviceCard";
import { CategoryCard } from "@/components/cards/CategoryCard";
import { InspirationCard } from "@/components/cards/InspirationCard";
import { ProductCard } from "@/components/cards/ProductCard";
import { BedFinder } from "@/components/home/BedFinder";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { TrustBenefits } from "@/components/home/TrustBenefits";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { image, products } from "@/data/products";

const categories = [
  ["Beds","/beds","photo-1505693416388-ac5ce068fe85"],["Mattresses","/mattresses","photo-1631049307264-da0ec9d70304"],
  ["Bedside Tables","/bedroom-furniture","photo-1558997519-83ea9252edf8"],["Chest of Drawers","/bedroom-furniture","photo-1615874694520-474822394e73"],
  ["Dressing Tables","/bedroom-furniture","photo-1618221195710-dd6b41faaea6"],["Wardrobes","/bedroom-furniture","photo-1616486338812-3dadae4b4ace"],
];
const inspiration = [["Hotel-style bedrooms","photo-1540518614846-7eded433c457"],["Modern bedrooms","photo-1616594039964-ae9021a400a0"],["Luxury bedrooms","photo-1617325247661-675ab4b64ae2"],["Neutral bedrooms","photo-1505693314120-0d443867891c"],["Small bedrooms","photo-1522708323590-d24dbb6b0267"],["Storage ideas","photo-1615874694520-474822394e73"]];

export default function Home() { return <>
  <Hero /><TrustBenefits />
  <section className="section shell"><SectionHeading title="Shop by category" link="/bedroom-furniture" /><div className="category-grid">{categories.map(([title,href,id]) => <CategoryCard key={title} title={title} href={href} image={image(id)} />)}</div></section>
  <BedFinder />
  <section className="section shell"><SectionHeading eyebrow="Curated for better rest" title="Featured products" link="/beds" /><div className="product-grid">{products.map(product => <ProductCard key={product.name} product={product} />)}</div></section>
  <section className="section shell inspiration"><SectionHeading eyebrow="Ideas for your space" title="Bedroom inspiration" link="/inspiration" /><div className="inspiration-grid">{inspiration.map(([title,id]) => <InspirationCard key={title} title={title} image={image(id)} />)}</div></section>
  <section className="section advice shell"><SectionHeading eyebrow="Expert guidance" title="Buying advice, made simple" link="/advice" /><div className="advice-grid">{["Bed Buying Guide","Mattress Buying Guide","Bed Size Guide","Ottoman Bed Guide"].map((title,i) => <AdviceCard key={title} title={title} number={`0${i+1}`} />)}</div></section>
  <Newsletter />
  </>; }
