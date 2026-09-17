import hero from "@/assets/kira-hero.jpg";
import emerald from "@/assets/kira-emerald.jpg";
import ivory from "@/assets/kira-ivory.jpg";
import plum from "@/assets/kira-plum.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  alternate: string;
  color: "wine" | "emerald" | "ivory" | "plum";
  sizes: string[];
};

export const imagery = { hero, emerald, ivory, plum };

export const products: Product[] = [
  { id: "zarina", name: "Zarina Silk Anarkali", category: "Anarkali", price: 18900, image: hero, alternate: plum, color: "wine", sizes: ["XS", "S", "M", "L", "XL"] },
  { id: "mehr", name: "Mehr Zari Lehenga", category: "Lehenga", price: 26800, image: emerald, alternate: hero, color: "emerald", sizes: ["S", "M", "L"] },
  { id: "noor", name: "Noor Blockprint Sari", category: "Sari", price: 12800, image: ivory, alternate: emerald, color: "ivory", sizes: ["Free Size"] },
  { id: "ira", name: "Ira Temple Silk Sari", category: "Sari", price: 16400, image: plum, alternate: ivory, color: "plum", sizes: ["Free Size"] },
  { id: "kaavya", name: "Kaavya Festive Kurta", category: "Kurta", price: 9800, image: emerald, alternate: ivory, color: "emerald", sizes: ["XS", "S", "M", "L"] },
  { id: "amaara", name: "Amaara Tissue Sari", category: "Sari", price: 14700, image: hero, alternate: emerald, color: "wine", sizes: ["Free Size"] },
  { id: "vanya", name: "Vanya Silk Lehenga", category: "Lehenga", price: 29500, image: plum, alternate: hero, color: "plum", sizes: ["S", "M", "L", "XL"] },
  { id: "riya", name: "Riya Heirloom Kurta", category: "Kurta", price: 11200, image: ivory, alternate: plum, color: "ivory", sizes: ["XS", "S", "M", "L", "XL"] },
];

export const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;