import hero from "@/assets/kira-hero.jpg";
import emerald from "@/assets/kira-emerald.jpg";
import ivory from "@/assets/kira-ivory.jpg";
import plum from "@/assets/kira-plum.jpg";
import zarinaImg from "@/assets/p-zarina.jpg";
import mehrImg from "@/assets/p-mehr.jpg";
import noorImg from "@/assets/p-noor.jpg";
import iraImg from "@/assets/p-ira.jpg";
import kaavyaImg from "@/assets/p-kaavya.jpg";
import amaaraImg from "@/assets/p-amaara.jpg";
import vanyaImg from "@/assets/p-vanya.jpg";
import riyaImg from "@/assets/p-riya.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  alternate: string;
  color: "wine" | "emerald" | "ivory" | "plum";
  sizes: string[];
  fabric?: string;
  detail?: string;
};

export const imagery = { hero, emerald, ivory, plum };

export const products: Product[] = [
  {
    id: "zarina",
    name: "Zarina Silk Anarkali",
    category: "Anarkali",
    price: 18900,
    image: zarinaImg,
    alternate: hero,
    color: "wine",
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "Pure silk with zari embroidery",
    detail: "A floor-sweeping anarkali in deep wine, hand-embroidered with gold zari butis and a dense hem border. Comes with a matching dupatta.",
  },
  {
    id: "mehr",
    name: "Mehr Zari Lehenga",
    category: "Lehenga",
    price: 26800,
    image: mehrImg,
    alternate: emerald,
    color: "emerald",
    sizes: ["S", "M", "L"],
    fabric: "Raw silk with antique zari",
    detail: "Emerald raw-silk lehenga with a hand-worked gold border, fitted blouse and organza dupatta. Twelve panels, cut for movement.",
  },
  {
    id: "noor",
    name: "Noor Blockprint Sari",
    category: "Sari",
    price: 12800,
    image: noorImg,
    alternate: ivory,
    color: "ivory",
    sizes: ["Free Size"],
    fabric: "Handloom cotton mul",
    detail: "Ivory mul cotton hand block-printed in natural indigo, finished with a deep printed pallu. Six and a half metres with blouse piece.",
  },
  {
    id: "ira",
    name: "Ira Temple Silk Sari",
    category: "Sari",
    price: 16400,
    image: iraImg,
    alternate: plum,
    color: "plum",
    sizes: ["Free Size"],
    fabric: "Kanjivaram silk, korvai border",
    detail: "Plum kanjivaram with a woven temple border and gold pallu, made on pit looms in Kanchipuram. Includes unstitched blouse.",
  },
  {
    id: "kaavya",
    name: "Kaavya Festive Kurta Set",
    category: "Kurta",
    price: 9800,
    image: kaavyaImg,
    alternate: emerald,
    color: "emerald",
    sizes: ["XS", "S", "M", "L"],
    fabric: "Silk blend with gold thread work",
    detail: "Emerald kurta with fine gold needlework at the neckline, paired with slim churidar. Everyday festive, easy to wear.",
  },
  {
    id: "amaara",
    name: "Amaara Tissue Sari",
    category: "Sari",
    price: 14700,
    image: amaaraImg,
    alternate: hero,
    color: "wine",
    sizes: ["Free Size"],
    fabric: "Silk tissue with zari stripe",
    detail: "Featherweight wine tissue sari shot with gold, drapes fluid and catches candlelight. Blouse piece included.",
  },
  {
    id: "vanya",
    name: "Vanya Bridal Lehenga",
    category: "Lehenga",
    price: 29500,
    image: vanyaImg,
    alternate: plum,
    color: "plum",
    sizes: ["S", "M", "L", "XL"],
    fabric: "Silk velvet with antique gold work",
    detail: "Deep plum bridal lehenga worked in antique gold zardozi, with a long trailing dupatta. Made to order in eight weeks.",
  },
  {
    id: "riya",
    name: "Riya Chanderi Kurta Set",
    category: "Kurta",
    price: 11200,
    image: riyaImg,
    alternate: ivory,
    color: "ivory",
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "Handwoven chanderi",
    detail: "Ivory chanderi kurta with gold buti motifs, matching dupatta and straight pants. Quiet, unhurried dressing.",
  },
];

export const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;
