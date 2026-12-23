import type { ImageMetadata } from "astro";
import iconMurals from "../assets/home/icon-murals.png";
import iconIllustration from "../assets/home/icon-illustration.png";
import iconVisualDesign from "../assets/home/icon-visual-design.png";
import iconArtObjects from "../assets/home/icon-art-objects.png";
import emami from "../assets/work/murals/emami-wildlife.jpg";
import southCoast from "../assets/work/murals/south-coast-diaries.jpg";
import localFoods from "../assets/work/spaces/storefront-facade.jpg";
import lavanya from "../assets/work/illustration/lavanya.jpg";
import traveller from "../assets/work/murals/the-traveller.jpg";
import classic from "../assets/work/murals/classic-guwahati.jpg";

export interface Service {
  title: string;
  text: string;
  href: string;
  icon: ImageMetadata;
}

export const services: Service[] = [
  { title: "Murals", text: "We create large scale art that transforms spaces and stories.", href: "/work#murals", icon: iconMurals },
  { title: "Illustration", text: "From ideas to imagery, we draw concepts that communicate and connect.", href: "/work#illustration", icon: iconIllustration },
  { title: "Visual Design", text: "We design identities and visuals that give brands a personality.", href: "/work#brand", icon: iconVisualDesign },
  { title: "Art Objects", text: "We make things worth keeping, using art & design.", href: "/shop", icon: iconArtObjects },
];

export interface FeaturedWork {
  title: string;
  detail: string;
  href: string;
  image: ImageMetadata;
  alt: string;
}

export const featuredWork: FeaturedWork[] = [
  // The design says "3758 sq ft"; the Work document says 600 sq.ft. This follows the Work page.
  { title: "Emami – Pacharia Factory", detail: "600 sq ft mural, Guwahati", href: "/work#murals", image: emami, alt: "Mural of two trees shaped like people, with a rhino, a tiger, a buffalo and a monkey" },
  { title: "South Coast", detail: "28 ft mural, Restaurant", href: "/work#spaces", image: southCoast, alt: "Blue, yellow and white mural covering the walls of South Coast" },
  { title: "Local Foods", detail: "Illustration & Visual Design", href: "/work#spaces", image: localFoods, alt: "Storefront wall covered in black, white, red and green artwork" },
  { title: "Lavanya", detail: "Digital Art, Arunachal Pradesh", href: "/work#illustration", image: lavanya, alt: "Illustrated mountain valley with a river, flowers and prayer flags" },
  { title: "The Traveller", detail: "200 sq ft mural, The Story House", href: "/work#murals", image: traveller, alt: "Mural of a traveller leaning on a yellow motorbike" },
  { title: "The Classic Guwahati", detail: "300 sq ft mural, Guwahati", href: "/work#murals", image: classic, alt: "Mural of the river at Guwahati with boats and a bicycle" },
];
