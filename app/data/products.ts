export type ProductCategory =
  | "Dumbbells"
  | "Weight Plates"
  | "Kettlebells"
  | "Fixed Barbells"
  | "Benches & Storage"
  | "Olympic Bars"
  | "Compact Cardio";

export type Product = {
  catalogNumber: string;
  slug: string;
  name: string;
  category: ProductCategory;
  image: string;
  range: string;
  materials: string;
  summary: string;
};

type ProductInput = Omit<Product, "image" | "summary"> & {
  summary?: string;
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

const categorySummary: Record<ProductCategory, string> = {
  Dumbbells:
    "Available for distributor, commercial gym and private-label enquiries.",
  "Weight Plates":
    "Final bore, marking, colour and packing are confirmed for each order.",
  Kettlebells:
    "Available as individual weights or configured sets for the target market.",
  "Fixed Barbells":
    "Straight, curl and set configurations are confirmed with the quotation.",
  "Benches & Storage":
    "Frame, upholstery, colour and packing details are confirmed per project.",
  "Olympic Bars":
    "Shaft, sleeve, load rating and packing are confirmed before production.",
  "Compact Cardio":
    "Final resistance system, console and packing are confirmed per quotation.",
};

function catalogueProduct(input: ProductInput): Product {
  const { summary, ...product } = input;

  return {
    ...product,
    image: `/images/products/catalog/${input.slug}.webp`,
    summary:
      summary ??
      `${input.name} from the current FEITELI factory-sourced range. ${categorySummary[input.category]}`,
  };
}

export const products: Product[] = [
  catalogueProduct({
    catalogNumber: "01",
    slug: "rubber-dumbbell",
    name: "Rubber Dumbbell",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "Rubber / steel handle",
  }),
  catalogueProduct({
    catalogNumber: "02",
    slug: "tpu-hammer-ten-side-dumbbell",
    name: "TPU Hammer Ten-Side Dumbbell",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "TPU / steel handle",
  }),
  catalogueProduct({
    catalogNumber: "03",
    slug: "tpu-hammer-square-head-dumbbell",
    name: "TPU Hammer Square-Head Dumbbell",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "TPU / steel handle",
  }),
  catalogueProduct({
    catalogNumber: "04",
    slug: "rubber-plated-handle-dumbbell",
    name: "Rubber Dumbbell - Plated Handle",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "Rubber / plated steel",
  }),
  catalogueProduct({
    catalogNumber: "05",
    slug: "pvc-lb-dumbbell",
    name: "PVC Dumbbell - LB Range",
    category: "Dumbbells",
    range: "5-100 lb, 5 lb increments",
    materials: "PVC / plated steel",
  }),
  catalogueProduct({
    catalogNumber: "06",
    slug: "pvc-kg-dumbbell",
    name: "PVC Dumbbell - KG Range",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "PVC / plated steel",
  }),
  catalogueProduct({
    catalogNumber: "07",
    slug: "captain-america-tpu-dumbbell",
    name: "Captain America TPU Dumbbell",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "TPU / plated steel",
  }),
  catalogueProduct({
    catalogNumber: "08",
    slug: "pev-tpu-ten-side-dumbbell",
    name: "PEV / TPU Ten-Side Dumbbell",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "PEV or TPU / steel handle",
  }),
  catalogueProduct({
    catalogNumber: "09",
    slug: "plastic-dipped-dumbbell",
    name: "Plastic-Dipped Dumbbell",
    category: "Dumbbells",
    range: "1-10 kg, 1 kg increments",
    materials: "Plastic-dipped iron",
  }),
  catalogueProduct({
    catalogNumber: "10",
    slug: "pev-ten-side-plate",
    name: "PEV Ten-Side Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "PEV-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "11",
    slug: "black-rubber-plate",
    name: "Black Rubber Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Rubber-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "12",
    slug: "three-hole-flying-plate",
    name: "Three-Hole Flying Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Rubber-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "13",
    slug: "pev-life-fitness-plate",
    name: "PEV Life Fitness Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "PEV-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "14",
    slug: "captain-america-tpu-plate",
    name: "Captain America TPU Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "TPU-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "15",
    slug: "captain-america-tpu-fixed-barbell",
    name: "Captain America TPU Fixed Barbell",
    category: "Fixed Barbells",
    range: "10-50 kg, 5 kg increments",
    materials: "TPU / chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "16",
    slug: "black-rubber-fixed-barbell",
    name: "Black Rubber Fixed Barbell",
    category: "Fixed Barbells",
    range: "10-50 kg, 5 kg increments",
    materials: "Rubber / chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "17",
    slug: "orbicular-rubber-fixed-barbell",
    name: "Orbicular Rubber Fixed Barbell",
    category: "Fixed Barbells",
    range: "10-50 kg, 5 kg increments",
    materials: "Rubber / chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "18",
    slug: "pev-ten-side-fixed-barbell",
    name: "PEV Ten-Side Fixed Barbell",
    category: "Fixed Barbells",
    range: "10-50 kg, 5 kg increments",
    materials: "PEV / chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "19",
    slug: "les-mills-barbell-set",
    name: "Les Mills Barbell Set",
    category: "Fixed Barbells",
    range: "20 kg set: 1.25 kg x2 / 2.5 kg x2 / 5 kg x2",
    materials: "Coated plates / steel bar",
    summary:
      "A complete group-training barbell set from the current factory range, with colour, branding and packing confirmed per order.",
  }),
  catalogueProduct({
    catalogNumber: "20",
    slug: "olympic-kettlebell",
    name: "Olympic Kettlebell",
    category: "Kettlebells",
    range: "4 / 6 / 8 / 10 kg; 12-32 kg options",
    materials: "Coated steel",
  }),
  catalogueProduct({
    catalogNumber: "21",
    slug: "plastic-kettlebell",
    name: "Plastic Kettlebell",
    category: "Kettlebells",
    range: "2-20 kg, 2 kg increments",
    materials: "Plastic-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "22",
    slug: "technogym-plate",
    name: "Technogym Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Coated iron",
  }),
  catalogueProduct({
    catalogNumber: "23",
    slug: "precor-plate",
    name: "Precor Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Coated iron",
  }),
  catalogueProduct({
    catalogNumber: "24",
    slug: "painted-plate",
    name: "Painted Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Painted iron",
  }),
  catalogueProduct({
    catalogNumber: "25",
    slug: "handle-painted-plate",
    name: "Handle Painted Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Painted iron",
  }),
  catalogueProduct({
    catalogNumber: "26",
    slug: "cpu-round-dumbbell",
    name: "CPU Round Dumbbell",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "CPU / steel handle",
  }),
  catalogueProduct({
    catalogNumber: "27",
    slug: "cpu-fixed-barbell",
    name: "CPU Fixed Barbell",
    category: "Fixed Barbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "CPU / chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "28",
    slug: "cpu-hammer-ten-side-dumbbell",
    name: "CPU Hammer Ten-Side Dumbbell",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "CPU / steel handle",
  }),
  catalogueProduct({
    catalogNumber: "29",
    slug: "cpu-hammer-specialty-dumbbell",
    name: "CPU Hammer Specialty Dumbbell",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "CPU / steel handle",
  }),
  catalogueProduct({
    catalogNumber: "30",
    slug: "cpu-custom-dumbbell",
    name: "CPU Custom Dumbbell",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "CPU / steel handle",
  }),
  catalogueProduct({
    catalogNumber: "31",
    slug: "cpu-technogym-plate",
    name: "CPU Technogym Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "CPU-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "32",
    slug: "cpu-straight-curl-fixed-barbell",
    name: "CPU Straight / Curl Fixed Barbell",
    category: "Fixed Barbells",
    range: "10-50 kg, 5 kg increments",
    materials: "CPU / chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "33",
    slug: "cpu-diamond-plate",
    name: "CPU Diamond Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "CPU-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "34",
    slug: "cpu-life-fitness-plate",
    name: "CPU Life Fitness Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "CPU-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "35",
    slug: "cpu-diamond-pattern-plate",
    name: "CPU Diamond Pattern Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "CPU-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "36",
    slug: "cpu-four-hole-white-plate",
    name: "CPU Four-Hole Plate - White",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "CPU-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "37",
    slug: "cpu-four-hole-gray-plate",
    name: "CPU Four-Hole Plate - Gray",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "CPU-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "38",
    slug: "cpu-hammer-fixed-barbell",
    name: "CPU Hammer Fixed Barbell",
    category: "Fixed Barbells",
    range: "10-50 kg, 5 kg increments",
    materials: "CPU / chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "39",
    slug: "gold-electroplated-2-5-50-dumbbell",
    name: "Gold Electroplated Dumbbell - 2.5 kg Range",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "Gold electroplated steel",
  }),
  catalogueProduct({
    catalogNumber: "40",
    slug: "gold-electroplated-1-10-dumbbell",
    name: "Gold Electroplated Dumbbell - 1 kg Range",
    category: "Dumbbells",
    range: "1-10 kg, 1 kg increments",
    materials: "Gold electroplated steel",
  }),
  catalogueProduct({
    catalogNumber: "41",
    slug: "chrome-electroplated-2-5-50-dumbbell",
    name: "Chrome Electroplated Dumbbell - 2.5 kg Range",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "Chrome electroplated steel",
  }),
  catalogueProduct({
    catalogNumber: "42",
    slug: "chrome-electroplated-1-10-dumbbell",
    name: "Chrome Electroplated Dumbbell - 1 kg Range",
    category: "Dumbbells",
    range: "1-10 kg, 1 kg increments",
    materials: "Chrome electroplated steel",
  }),
  catalogueProduct({
    catalogNumber: "43",
    slug: "electroplated-lid-dumbbell",
    name: "Electroplated Dumbbell with Lid",
    category: "Dumbbells",
    range: "2.5-50 kg, 2.5 kg increments",
    materials: "Electroplated steel",
  }),
  catalogueProduct({
    catalogNumber: "44",
    slug: "hand-grip-hole-plated-plate",
    name: "Hand-Grip Hole Plated Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Electroplated iron",
  }),
  catalogueProduct({
    catalogNumber: "45",
    slug: "electroplated-plate",
    name: "Electroplated Barbell Plate",
    category: "Weight Plates",
    range: "2.5 / 5 / 10 / 15 / 20 / 25 kg",
    materials: "Electroplated iron",
  }),
  catalogueProduct({
    catalogNumber: "46",
    slug: "electroplated-fixed-barbell",
    name: "Electroplated Fixed Barbell",
    category: "Fixed Barbells",
    range: "10-50 kg, 5 kg increments",
    materials: "Electroplated steel",
  }),
  catalogueProduct({
    catalogNumber: "47",
    slug: "macaron-colour-rubber-plate",
    name: "Macaron Colour Rubber Plate",
    category: "Weight Plates",
    range: "5 / 10 / 15 / 20 / 25 kg",
    materials: "Rubber-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "48",
    slug: "colour-rubber-plate",
    name: "Colour Rubber Barbell Plate",
    category: "Weight Plates",
    range: "5 / 10 / 15 / 20 / 25 kg",
    materials: "Rubber-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "49",
    slug: "olympic-colour-rubber-plate",
    name: "Olympic Colour Rubber Plate",
    category: "Weight Plates",
    range: "5 / 10 / 15 / 20 / 25 kg",
    materials: "Rubber-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "50",
    slug: "olympic-colour-cpu-plate",
    name: "Olympic Colour CPU Plate",
    category: "Weight Plates",
    range: "5 / 10 / 15 / 20 / 25 kg",
    materials: "CPU-coated iron",
  }),
  catalogueProduct({
    catalogNumber: "51",
    slug: "flat-bench",
    name: "Flat Bench",
    category: "Benches & Storage",
    range: "Approx. 1400 x 680 x 420 mm",
    materials: "Steel frame / upholstered pad",
  }),
  catalogueProduct({
    catalogNumber: "52",
    slug: "adjustable-web-board",
    name: "Adjustable Web Board",
    category: "Benches & Storage",
    range: "Approx. 1650 x 680 x 1000 mm",
    materials: "Steel frame / upholstered pads",
  }),
  catalogueProduct({
    catalogNumber: "53",
    slug: "utility-bench",
    name: "Utility Bench",
    category: "Benches & Storage",
    range: "Approx. 1060 x 680 x 900 mm",
    materials: "Steel frame / upholstered pads",
  }),
  catalogueProduct({
    catalogNumber: "54",
    slug: "adjustable-bench",
    name: "Adjustable Bench",
    category: "Benches & Storage",
    range: "Approx. 1380 x 680 x 690 mm",
    materials: "Steel frame / upholstered pads",
  }),
  catalogueProduct({
    catalogNumber: "55",
    slug: "double-layer-12-pair-rack",
    name: "Double-Layer 12-Pair Dumbbell Rack",
    category: "Benches & Storage",
    range: "12-pair storage configuration",
    materials: "Powder-coated steel",
  }),
  catalogueProduct({
    catalogNumber: "56",
    slug: "double-layer-6-pair-rack",
    name: "Double-Layer 6-Pair Dumbbell Rack",
    category: "Benches & Storage",
    range: "Approx. 1400 x 630 x 820 mm",
    materials: "Powder-coated steel",
  }),
  catalogueProduct({
    catalogNumber: "57",
    slug: "double-layer-10-pair-rack",
    name: "Double-Layer 10-Pair Dumbbell Rack",
    category: "Benches & Storage",
    range: "Approx. 2270 x 630 x 820 mm",
    materials: "Powder-coated steel",
  }),
  catalogueProduct({
    catalogNumber: "58",
    slug: "three-layer-9-pair-rack",
    name: "Three-Layer 9-Pair Dumbbell Rack",
    category: "Benches & Storage",
    range: "Approx. 2200 x 997 x 660 mm",
    materials: "Powder-coated steel",
  }),
  catalogueProduct({
    catalogNumber: "59",
    slug: "double-layer-dumbbell-rack",
    name: "Double-Layer Dumbbell Rack",
    category: "Benches & Storage",
    range: "Approx. 2460 x 660 x 730 mm",
    materials: "Powder-coated steel",
  }),
  catalogueProduct({
    catalogNumber: "60",
    slug: "vertical-dumbbell-rack",
    name: "Vertical Dumbbell Rack",
    category: "Benches & Storage",
    range: "Approx. 856 x 1189 x 750 mm",
    materials: "Powder-coated steel",
  }),
  catalogueProduct({
    catalogNumber: "61",
    slug: "700lb-decorative-chrome-bar",
    name: "700 lb Decorative Chrome Men's Bar",
    category: "Olympic Bars",
    range: "2.2 m / 30 mm diameter / 700 lb rating",
    materials: "Chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "62",
    slug: "1000lb-mens-bar",
    name: "1000 lb Men's Bar",
    category: "Olympic Bars",
    range: "2.2 m / 28 mm diameter / 1000 lb rating",
    materials: "Chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "63",
    slug: "1500lb-olympic-bar",
    name: "1500 lb Olympic Bar",
    category: "Olympic Bars",
    range: "2.2 m / 28 mm diameter / 1500 lb rating",
    materials: "Chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "64",
    slug: "2000lb-olympic-bar",
    name: "2000 lb Olympic Bar",
    category: "Olympic Bars",
    range: "2.2 m / 28 mm diameter / 2000 lb rating",
    materials: "Chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "65",
    slug: "small-straight-bar",
    name: "Small Straight Bar",
    category: "Olympic Bars",
    range: "1.2 m / 28 mm diameter",
    materials: "Chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "66",
    slug: "curved-bar",
    name: "Curved Bar",
    category: "Olympic Bars",
    range: "1.2 m / 28 mm diameter",
    materials: "Chrome-plated steel",
  }),
  catalogueProduct({
    catalogNumber: "67",
    slug: "indoor-bike",
    name: "Indoor Bike",
    category: "Compact Cardio",
    range: "Approx. 1350 x 480 x 1030 mm",
    materials: "Steel frame",
  }),
];

const featuredSlugs = [
  "rubber-dumbbell",
  "black-rubber-plate",
  "olympic-kettlebell",
  "adjustable-bench",
  "double-layer-6-pair-rack",
  "1500lb-olympic-bar",
];

export const featuredProducts = featuredSlugs.map((slug) => {
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    throw new Error(`Featured product not found: ${slug}`);
  }

  return product;
});
