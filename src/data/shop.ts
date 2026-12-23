import type { ImageMetadata } from "astro";
import popNoise from "../assets/work/illustration/pop-noise-tee.jpg";
import monochrome from "../assets/work/illustration/monochrome-tracks.jpg";
import notebook from "../assets/shop/notebook.jpg";
import print1 from "../assets/shop/art-print-1.jpg";
import print2 from "../assets/shop/art-print-2.jpg";
import print3 from "../assets/shop/art-print-3.jpg";
import print4 from "../assets/shop/art-print-4.jpg";
import print5 from "../assets/shop/art-print-5.jpg";

export interface ShopProduct {
  /** Leave out until a name is confirmed. */
  name?: string;
  image: ImageMetadata;
  alt: string;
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
  /** Where the category's products are sold, if they are sold online. */
  storeUrl?: string;
  products: ShopProduct[];
}

/** The WhatsApp number on the Contact page, with the country code and no "+" or spaces. */
export const whatsappNumber = "917578013817";

export const shopCategories: ShopCategory[] = [
  {
    slug: "merch",
    name: "Merch",
    note: "Made to move with you",
    tagline: "Wear a little Purple Trope.",
    description: "T-shirts, totes, and other playful everyday companions.",
    cover: popNoise,
    coverAlt: "White T-shirt with a colourful doodle print",
    storeUrl: "https://purpletrope.com",
    products: [
      { name: "Pop Noise", image: popNoise, alt: "White T-shirt with a dense, colourful doodle print" },
      { name: "Monochrome Tracks", image: monochrome, alt: "Black and white all-over print T-shirt" },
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
    // Two more product photos are still to come.
    products: [{ image: notebook, alt: "Hardcover notebook with a colourful illustrated cover and a ribbon marker" }],
  },
  {
    slug: "art-prints",
    name: "Art Prints",
    note: "Art belongs everywhere",
    tagline: "Take a little art home.",
    description: "Artwork and illustrations to collect, display and live with.",
    cover: print5,
    coverAlt: "Black and white doodle artwork with red, yellow and blue accents",
    products: [
      { image: print1, alt: "Dense, colourful artwork with faces, trees and leaves" },
      { image: print2, alt: "Blue and yellow artwork with a figure seen from behind and flowing ribbons" },
      { image: print3, alt: "Yellow and black artwork with spirals and a row of small figures" },
      { image: print4, alt: "Artwork about Assam with a temple, palm trees, a rhino and a gamosa" },
      { image: print5, alt: "Black and white doodle artwork with a large eye and red, yellow and blue accents" },
    ],
  },
];
