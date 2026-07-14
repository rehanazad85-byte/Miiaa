export type Product = {
  name: string;
  price: number;
  image: string;
  badge?: string;
};

const bedroomImages = [
  "photo-1616486338812-3dadae4b4ace",
  "photo-1617325247661-675ab4b64ae2",
  "photo-1505693416388-ac5ce068fe85",
  "photo-1616594039964-ae9021a400a0",
  "photo-1566665797739-1674de7a421a",
  "photo-1505693314120-0d443867891c",
  "photo-1618221195710-dd6b41faaea6",
  "photo-1522708323590-d24dbb6b0267",
  "photo-1615874694520-474822394e73",
  "photo-1558997519-83ea9252edf8",
  "photo-1631049307264-da0ec9d70304",
  "photo-1540518614846-7eded433c457",
];

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

export const products: Product[] = [
  ["Miiaa Florence Ottoman Bed", 549, "Best seller"],
  ["Miiaa Vienna Wingback Bed", 599, "New"],
  ["Miiaa Kensington Divan Bed", 449],
  ["Miiaa Camden Storage Bed", 529],
  ["Miiaa Mayfair Upholstered Bed", 489],
  ["Miiaa Chelsea TV Bed", 699, "TV ready"],
  ["Miiaa Hampton Panel Bed", 469],
  ["Miiaa Oxford Chesterfield Bed", 579],
  ["Miiaa Belgravia Bed", 649],
  ["Miiaa Richmond Bedside Table", 129],
  ["Miiaa Hyde Park Mattress", 249],
  ["Miiaa Kensington Mattress", 299],
].map(([name, price, badge], index) => ({
  name: name as string,
  price: price as number,
  badge: badge as string | undefined,
  image: image(bedroomImages[index]),
}));

export { image };
