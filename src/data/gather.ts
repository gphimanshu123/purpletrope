import type { ImageMetadata } from "astro";
import mind1 from "../assets/gather/mind-india-1.jpg";
import mind2 from "../assets/gather/mind-india-2.jpg";
import mind3 from "../assets/gather/mind-india-3.jpg";
import boom1 from "../assets/gather/boomerang-1.jpg";
import boom2 from "../assets/gather/boomerang-2.jpg";
import boom3 from "../assets/gather/boomerang-3.jpg";
import mon1 from "../assets/gather/mongeet-1.jpg";
import mon2 from "../assets/gather/mongeet-2.jpg";
import mon3 from "../assets/gather/mongeet-3.jpg";
import mon4 from "../assets/gather/mongeet-4.jpg";

export interface GatherEvent {
  id: string;
  title: string;
  subtitle: string;
  body: string[];
  meta: string;
  images: { src: ImageMetadata; alt: string }[];
}

export const gatherEvents: GatherEvent[] = [
  {
    id: "mind-india",
    title: "Making the Invisible Visible",
    subtitle: "MIND India × Purple Trope",
    body: [
      "Purple Trope Art House collaborated with MIND India, Institute of Positive Mental Health and Research, during the consultative meet Making the Invisible Visible: Embedding Wellness in Everyday Life, held in Guwahati on September 8–9, 2023.",
      "Led by D’Jenie, the session brought together participants from across India and beyond to create a collective canvas while exploring the relationship between art, mental wellbeing, stress, and everyday life.",
      "The artwork became more than an outcome—it became a shared space for conversation, reflection and expression.",
    ],
    meta: "Art Session · Wellbeing · 2023",
    images: [
      { src: mind1, alt: "Two women standing beside the finished collective canvas on an easel" },
      { src: mind2, alt: "Two participants adding details to the collective canvas" },
      { src: mind3, alt: "A speaker at the podium during the MIND India consultative meet" },
    ],
  },
  {
    id: "boomerang",
    title: "Boomerang - Colour Splash",
    subtitle: "Art, Play & Imagination",
    body: [
      "A playful art session with little creators at Boomerang, Guwahati.",
      "A day of colour, curiosity and plenty of giggles. Purple Trope brought its creative energy to Boomerang, Guwahati, for a playful mask-making and painting session with little ones.",
      "Led by D’Jenie, the session invited the children to explore colours, shapes and their own imagination—turning simple masks into colourful expressions of their personalities.",
    ],
    meta: "Creative Workshop · Children · 2024",
    images: [
      { src: boom1, alt: "Group holding up their finished smiling cardboard masks" },
      { src: boom2, alt: "Participants making masks around a long table" },
      { src: boom3, alt: "Children painting cardboard masks with help from the team" },
    ],
  },
  {
    id: "mongeet",
    title: "Mongeet",
    subtitle: "Mentorship | Art Residency | Creative Exchange",
    body: [
      "As a mentor at Montulika’s Mongit 2026 Art Residency, D’Jenie spent time with young artists, guiding them through their creative processes and encouraging them to explore art beyond technique. Through conversations, experimentation and hands-on exploration, the residency became a space for ideas to unfold, voices to emerge and art to become a shared language.",
    ],
    meta: "Art Residency · Mentorship · Painting · Installation · 2026",
    images: [
      { src: mon1, alt: "A mentor leaning over a group of young artists as they draw" },
      { src: mon2, alt: "Drawings and paintings spread out on a red carpet" },
      { src: mon3, alt: "Residency participants standing together under a blue striped canopy" },
      { src: mon4, alt: "Residency group photo in front of a bamboo stage" },
    ],
  },
  {
    // No photos were supplied for this one yet. Add them to `images` when they arrive.
    id: "wonder-and-wander",
    title: "Wonder & Wander",
    subtitle: "Where Curiosity Becomes Creativity",
    body: [
      "A monthly gathering for curious humans, Wonder & Wander is a space to slow down, observe, explore and create. Through mindful art-making, visual exploration, doodling and journaling, each session invites participants to look at the familiar with fresh eyes—and discover where curiosity can take them.",
    ],
    meta: "Creative Gathering · Art Exploration · Journaling · 2026",
    images: [],
  },
];
