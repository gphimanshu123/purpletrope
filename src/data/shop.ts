import type { ImageMetadata } from "astro";
import popNoise from "../assets/work/illustration/pop-noise-tee.jpg";
import hoodie from "../assets/shop/merch-hoodie.jpg";
import monochrome from "../assets/work/illustration/monochrome-tracks.jpg";
import notebook from "../assets/shop/notebook.jpg";
import circles from "../assets/shop/art-print-circles.jpg";
import yearningTree from "../assets/shop/art-print-yearning-tree.jpg";
import freedom from "../assets/shop/art-print-freedom.jpg";
import scribble from "../assets/shop/art-print-scribble.jpg";
import whispers from "../assets/shop/art-print-whispers.jpg";
import assam from "../assets/shop/art-print-assam.jpg";

export interface PrintSize {
  size: string;
  /** In rupees */
  price: number;
}

export interface ShopProduct {
  /** Leave out until a name is confirmed. */
  name?: string;
  image: ImageMetadata;
  alt: string;
  /** What it is, for example "Canvas print". Shown as the title while there is no name. */
  material?: string;
  /** Products with sizes open a details window instead of only the picture. */
  sizes?: PrintSize[];
}

export interface ShopCategory {
  slug: string;
  name: string;
  /** Handwritten note above the square on the main shop page. */
  note: string;
  tagline: string;
  description: string;
  cover: ImageMetadata;
  coverAlt: string;
  /** Which part of the cover stays visible in the square, as a CSS object-position. */
  coverPosition?: string;
  /** Where the category's products are sold, if they are sold online. */
  storeUrl?: string;
  /** Words on the WhatsApp button. */
  buttonLabel?: string;
  products: ShopProduct[];
}

/** The WhatsApp number on the Contact page, with the country code and no "+" or spaces. */
const whatsappNumber = "919395660133";

/** Opens a WhatsApp chat with the message already typed in. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

// Sizes and prices from Purple Trope's Shop document.
const landscapeSizes: PrintSize[] = [
  { size: "2.5 × 3.3 feet", price: 4600 },
  { size: "1.6 × 2.5 feet", price: 2800 },
  { size: "1.3 × 1.6 feet", price: 1350 },
  { size: "8 × 12 inches", price: 800 },
];
const squareSizes: PrintSize[] = [
  { size: "3 × 3 feet", price: 5000 },
  { size: "2 × 2 feet", price: 3500 },
  { size: "1.5 × 1.5 feet", price: 2500 },
  { size: "12 × 12 inches", price: 1500 },
];

export const shopCategories: ShopCategory[] = [
  {
    slug: "merch",
    name: "Merch",
    note: "Made to move with you",
    tagline: "Wear a little Purple Trope.",
    description: "T-shirts, totes, and other playful everyday companions.",
    cover: hoodie,
    coverAlt: "White hoodie with a black line-art print of music and city shapes",
    coverPosition: "50% 22%",
    storeUrl: "https://purpletrope.com",
    products: [
      // Its name is still to come.
      { material: "Hoodie", image: hoodie, alt: "White hoodie with a black line-art print of piano keys, a cassette, a camera and other music shapes" },
      { name: "Pop Noise", material: "Wearable Tee", image: popNoise, alt: "White T-shirt with a dense, colourful doodle print" },
      { name: "Monochrome Tracks", material: "Art you can wear", image: monochrome, alt: "Black and white all-over print T-shirt" },
    ],
  },
  {
    slug: "mindful-products",
    name: "Mindful Products",
    note: "Little rituals, big feelings",
    tagline: "Things made with intention.",
    description: "Thoughtful creations for everyday rituals.",
    cover: notebook,
    coverAlt: "Hardcover notebook with a colourful illustrated cover",
    buttonLabel: "Get yours",
    // Two more product photos are still to come.
    products: [{ name: "Mindful Musings Journal", image: notebook, alt: "Hardcover notebook with a colourful illustrated cover and a ribbon marker" }],
  },
  {
    slug: "art-prints",
    name: "Art Prints",
    note: "Art belongs everywhere",
    tagline: "Take a little art home.",
    buttonLabel: "Own a little art",
    description: "Artwork and illustrations to collect, display and live with.",
    cover: whispers,
    coverAlt: "Black and white doodle artwork with red, yellow and blue accents",
    products: [
      { name: "Circles of Commencement", image: circles, alt: "Blue and orange painting with circles, a leaf and a guitar player beside a fire", material: "Canvas print", sizes: landscapeSizes },
      { name: "The Yearning Tree", image: yearningTree, alt: "Dense, colourful artwork with faces, trees and leaves", material: "Canvas print", sizes: landscapeSizes },
      { name: "Freedom", image: freedom, alt: "Blue and yellow artwork with a figure seen from behind and flowing ribbons", material: "Canvas print", sizes: landscapeSizes },
      { name: "Scribble of Survival", image: scribble, alt: "Yellow and black artwork with spirals and a row of small figures", material: "Canvas print", sizes: squareSizes },
      { name: "Whispers of Strength", image: whispers, alt: "Black and white doodle artwork with a large eye and red, yellow and blue accents", material: "Canvas print", sizes: squareSizes },
      // Sent with the first art print pictures, but not in the Shop document:
      // its name, sizes and prices are still to come.
      { material: "Art print", image: assam, alt: "Artwork about Assam with a temple, palm trees, a rhino and a gamosa" },
    ],
  },
];
