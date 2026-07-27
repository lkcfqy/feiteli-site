export type ProductCategory =
  | "Dumbbells"
  | "Weight Plates"
  | "Kettlebells"
  | "Fixed Barbells"
  | "Benches & Storage"
  | "Olympic Bars"
  | "Compact Cardio";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  image: string;
  range: string;
  materials: string;
  summary: string;
};

export const productCategories: ProductCategory[] = [
  "Dumbbells",
  "Weight Plates",
  "Kettlebells",
  "Fixed Barbells",
  "Benches & Storage",
  "Olympic Bars",
  "Compact Cardio",
];

export const products: Product[] = [
  {
    slug: "colour-ten-side-dumbbells",
    name: "Colour Ten-Side Dumbbells",
    category: "Dumbbells",
    image: "/images/products/dumbbells-colour.webp",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "TPU / PEV",
    summary:
      "A stable multi-sided head with colour and weight-marking options for training floors and studios.",
  },
  {
    slug: "hex-dumbbells",
    name: "Hex Dumbbell Range",
    category: "Dumbbells",
    image: "/images/products/dumbbells-hex.webp",
    range: "5-100 lb, 5 lb increments",
    materials: "PVC / rubber options",
    summary:
      "Classic hex geometry with a plated, knurled handle for compact commercial and home-gym ranges.",
  },
  {
    slug: "pev-ten-side-dumbbells",
    name: "PEV Ten-Side Dumbbells",
    category: "Dumbbells",
    image: "/images/products/dumbbells-ten-side.webp",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "PEV / TPU",
    summary:
      "A clean commercial profile available with custom end-cap, colour and weight-marking configurations.",
  },
  {
    slug: "gold-electroplated-dumbbells",
    name: "Gold Electroplated Dumbbells",
    category: "Dumbbells",
    image: "/images/products/dumbbells-gold.webp",
    range: "1-10 kg or 2.5-50 kg",
    materials: "Electroplated steel",
    summary:
      "A premium reflective finish for boutique studios, display sets and distinctive training spaces.",
  },
  {
    slug: "chrome-electroplated-dumbbells",
    name: "Chrome Electroplated Dumbbells",
    category: "Dumbbells",
    image: "/images/products/dumbbells-chrome.webp",
    range: "1-10 kg or 2.5-50 kg",
    materials: "Electroplated steel",
    summary:
      "A polished chrome option with multiple weight intervals and private-label marking available.",
  },
  {
    slug: "rubber-grip-plates",
    name: "Rubber Grip Plates",
    category: "Weight Plates",
    image: "/images/products/plates-rubber.webp",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Rubber-coated iron",
    summary:
      "Easy-handling grip geometry for plate-loaded training, storage and general commercial use.",
  },
  {
    slug: "painted-olympic-plates",
    name: "Painted Olympic Plates",
    category: "Weight Plates",
    image: "/images/products/plates-painted.webp",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Painted iron",
    summary:
      "A straightforward value-led plate option with custom marking and packaging available by order.",
  },
  {
    slug: "macaron-colour-plates",
    name: "Macaron Colour Plates",
    category: "Weight Plates",
    image: "/images/products/plates-macaron.webp",
    range: "5 / 10 / 15 / 20 / 25 kg",
    materials: "Rubber",
    summary:
      "Soft colour coding helps buyers create a distinctive studio range and an easy-to-read weight system.",
  },
  {
    slug: "olympic-colour-plates",
    name: "Olympic Colour Plates",
    category: "Weight Plates",
    image: "/images/products/plates-olympic-colour.webp",
    range: "5 / 10 / 15 / 20 / 25 kg",
    materials: "Rubber / CPU options",
    summary:
      "Colour-coded Olympic plates for commercial floors, strength studios and project-based supply.",
  },
  {
    slug: "olympic-kettlebells",
    name: "Olympic Kettlebells",
    category: "Kettlebells",
    image: "/images/products/kettlebells-olympic.webp",
    range: "4-32 kg",
    materials: "Steel / coated options",
    summary:
      "A broad training range with weight-based colour selection and individual or set packing options.",
  },
  {
    slug: "pev-fixed-barbells",
    name: "PEV Fixed Barbells",
    category: "Fixed Barbells",
    image: "/images/products/fixed-barbell.webp",
    range: "10-50 kg, 5 kg increments",
    materials: "PEV-coated heads",
    summary:
      "Straight and curl-bar configurations for fixed-weight strength areas and studio circuits.",
  },
  {
    slug: "adjustable-bench",
    name: "Commercial Adjustable Bench",
    category: "Benches & Storage",
    image: "/images/products/bench-adjustable.webp",
    range: "Approx. 1380 x 680 x 690 mm",
    materials: "Steel frame / upholstered pads",
    summary:
      "Multi-position support for free-weight training, configured to match a commercial floor package.",
  },
  {
    slug: "flat-bench",
    name: "Flat Bench",
    category: "Benches & Storage",
    image: "/images/products/bench-flat.webp",
    range: "Approx. 1400 x 680 x 420 mm",
    materials: "Steel frame / upholstered pad",
    summary:
      "A simple, stable flat bench for dumbbell areas and general strength training.",
  },
  {
    slug: "utility-bench",
    name: "Utility Bench",
    category: "Benches & Storage",
    image: "/images/products/bench-utility.webp",
    range: "Approx. 1060 x 680 x 900 mm",
    materials: "Steel frame / upholstered pads",
    summary:
      "A compact utility format for seated free-weight work and mixed commercial layouts.",
  },
  {
    slug: "compact-adjustable-bench",
    name: "Compact Adjustable Bench",
    category: "Benches & Storage",
    image: "/images/products/bench-compact.webp",
    range: "Approx. 1650 x 680 x 1000 mm",
    materials: "Steel frame / upholstered pads",
    summary:
      "A space-conscious adjustable option for studios, hotels and compact strength areas.",
  },
  {
    slug: "six-pair-dumbbell-rack",
    name: "Six-Pair Dumbbell Rack",
    category: "Benches & Storage",
    image: "/images/products/rack-six-pair.webp",
    range: "Approx. 1400 x 630 x 820 mm",
    materials: "Powder-coated steel",
    summary:
      "Two-level storage for compact dumbbell sets, with larger rack configurations also available.",
  },
  {
    slug: "nine-pair-dumbbell-rack",
    name: "Nine-Pair Dumbbell Rack",
    category: "Benches & Storage",
    image: "/images/products/rack-nine-pair.webp",
    range: "Approx. 2200 x 997 x 660 mm",
    materials: "Powder-coated steel",
    summary:
      "Three-level commercial storage designed to keep a broader free-weight range organised.",
  },
  {
    slug: "vertical-dumbbell-rack",
    name: "Vertical Dumbbell Rack",
    category: "Benches & Storage",
    image: "/images/products/rack-vertical.webp",
    range: "Approx. 856 x 1189 x 750 mm",
    materials: "Powder-coated steel",
    summary:
      "A vertical footprint for buyers who need efficient storage in a smaller training zone.",
  },
  {
    slug: "olympic-training-bar",
    name: "Olympic Training Bar",
    category: "Olympic Bars",
    image: "/images/products/bar-olympic.webp",
    range: "2.2 m / 28 mm / 700-2,000 lb options",
    materials: "Chrome-plated steel",
    summary:
      "Multiple load ratings and shaft configurations for general commercial and Olympic-style training.",
  },
  {
    slug: "curved-training-bar",
    name: "Curved Training Bar",
    category: "Olympic Bars",
    image: "/images/products/bar-curved.webp",
    range: "1.2 m / 28 mm",
    materials: "Chrome-plated steel",
    summary:
      "A compact curl-bar format for free-weight areas, racks and complete accessory packages.",
  },
  {
    slug: "indoor-bike",
    name: "Indoor Training Bike",
    category: "Compact Cardio",
    image: "/images/products/indoor-bike.webp",
    range: "Approx. 1350 x 480 x 1030 mm",
    materials: "Steel frame",
    summary:
      "A compact cardio add-on for mixed gym projects; final resistance system and console are confirmed per quote.",
  },
];

export const featuredProducts = [
  products[0],
  products[5],
  products[9],
  products[11],
  products[15],
  products[18],
];
