import productBouquet from "@/assets/product-bouquet.jpg";
import productHandmade from "@/assets/product-handmade-bouquet.jpg";
import productCandles from "@/assets/product-candles.jpg";
import productFrames from "@/assets/product-frames.jpg";
import productFlowerCards from "@/assets/product-flower-cards.jpg";

export interface Product {
  id: string;
  name: string;
  moq: string;
  price: string;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "crochet-bouquet",
    name: "Crochet Flower Bouquet",
    moq: "30 pieces",
    price: "₹149/piece",
    image: productBouquet,
    description:
      "Handmade aesthetic crochet flower bouquet suitable for appreciation gifting, corporate events and celebrations.",
  },
  {
    id: "handmade-bouquet",
    name: "Handmade Bouquet",
    moq: "25 pieces",
    price: "₹199/piece",
    image: productHandmade,
    description:
      "Beautiful handmade bouquet crafted with premium materials, perfect for employee welcome kits and event giveaways.",
  },
  {
    id: "scented-candles",
    name: "Scented Candles",
    moq: "40 pieces",
    price: "₹99/piece",
    image: productCandles,
    description:
      "Elegant scented candles in aesthetic jars, ideal for corporate gifting and festive celebrations.",
  },
  {
    id: "custom-frames",
    name: "Custom Frames",
    moq: "20 pieces",
    price: "₹249/piece",
    image: productFrames,
    description:
      "Handmade decorative photo frames with custom branding options, perfect for appreciation and milestone gifting.",
  },
  {
    id: "flower-cards",
    name: "Flower Cards",
    moq: "50 pieces",
    price: "₹59/piece",
    image: productFlowerCards,
    description:
      "Delicate handmade flower greeting cards, ideal for personalized messages and event invitations.",
  },
];
