import type { ImageMetadata } from "astro";

import southCoastHero from "../assets/work/murals/south-coast-diaries.jpg";
import emamiSpace from "../assets/work/murals/emami-space.jpg";
import theTraveller from "../assets/work/murals/the-traveller.jpg";
import classicGuwahati from "../assets/work/murals/classic-guwahati.jpg";
import emamiWildlife from "../assets/work/murals/emami-wildlife.jpg";

import circles from "../assets/work/illustration/circles-of-commencement.jpg";
import southCoast from "../assets/work/illustration/south-coast-diaries.jpg";
import zubeen from "../assets/work/illustration/ode-to-zubeen-garg.jpg";
import northEast from "../assets/work/illustration/slice-of-north-east-india.jpg";
import journalCover from "../assets/work/illustration/journal-cover.jpg";
import popNoise from "../assets/work/illustration/pop-noise-tee.jpg";
import lavanya from "../assets/work/illustration/lavanya.jpg";
import smallTownGirl from "../assets/work/illustration/diary-of-a-small-town-girl.jpg";
import monochromeTracks from "../assets/work/illustration/monochrome-tracks.jpg";

import shergaon from "../assets/work/brand/shergaon-folk-quest.jpg";
import ashtangis from "../assets/work/brand/ashtangis-yogshala.jpg";
import jenies from "../assets/work/brand/jenies-mascara.jpg";
import yofrost from "../assets/work/brand/yofrost.jpg";
import foodies from "../assets/work/brand/foodies.jpg";
import bunkers from "../assets/work/brand/bunkers-nite.jpg";
import ecoLeaf from "../assets/work/brand/eco-leaf.jpg";
import imva from "../assets/work/brand/imva.jpg";
import assamEmblem from "../assets/work/brand/assam-emblem.jpg";
import okNe from "../assets/work/brand/ok-ne.jpg";

import triptych from "../assets/work/spaces/triptych.jpg";
import counterMural from "../assets/work/spaces/counter-mural.jpg";
import rollThroughTime from "../assets/work/spaces/a-roll-through-time.jpg";
import storefront from "../assets/work/spaces/storefront-facade.jpg";
import foodsCounter from "../assets/work/spaces/local-foods-counter.jpg";
import southCoastCounter from "../assets/work/spaces/south-coast-counter.jpg";
import kiosk from "../assets/work/spaces/kiosk-wrap.jpg";

/** A taped, polaroid-style card. */
export interface ArtCard {
  /** Handwritten label above the card. Without one, the next of cardNotes is used. */
  note?: string;
  /** Small line above the title. */
  category?: string;
  title: string;
  /** Small line below the title. */
  detail?: string;
  /** Underlined line at the bottom, for cards that open a details window. */
  more?: string;
  /** Id of the details window to open instead of the large picture. */
  opens?: string;
  /** Page the card goes to instead. */
  href?: string;
  image: ImageMetadata;
  alt: string;
}

export interface BrandMark {
  title: string;
  description: string;
  tag: string;
  image: ImageMetadata;
}

export const hero = {
  title: "South Coast Diaries",
  place: "South Coast, Guwahati",
  image: southCoastHero,
  alt: "Blue, yellow and white mural covering the walls of South Coast, Guwahati",
};

/** The handwritten labels, in the order they repeat. */
export const cardNotes = [
  "a thought in colour",
  "made from imagination",
  "lines in motion",
  "wall-scale dreams",
  "stories on fabric",
  "ink & rhythm in public",
];

export const murals: ArtCard[] = [
  {
    title: "Emami Pacharia Factory",
    category: "Mural",
    detail: "600 sq.ft. | Guwahati",
    image: emamiSpace,
    alt: "Mural of tree-trunk hands holding the Earth against a night sky full of planets",
  },
  {
    title: "The Traveller - The Story House",
    category: "Mural",
    detail: "200 sq.ft. | Guwahati",
    image: theTraveller,
    alt: "Mural of a traveller leaning on a yellow motorbike in front of colourful abstract shapes",
  },
  {
    title: "The Classic Guwahati",
    category: "Mural",
    detail: "300 sq.ft. | Guwahati",
    image: classicGuwahati,
    alt: "Mural of the river at Guwahati with boats, a tea stall, a bicycle and a red and white gamosa",
  },
  {
    title: "Emami Pacharia Factory",
    category: "Mural",
    detail: "600 sq.ft. | Guwahati",
    image: emamiWildlife,
    alt: "Mural of two trees shaped like people, with a rhino, a tiger, a buffalo and a monkey",
  },
];

export const illustrations: ArtCard[] = [
  { note: "a thought in colour", category: "Original Artwork", title: "Circles of Commencement", image: circles, alt: "Abstract blue and yellow painting with circles and a guitar player" },
  { note: "made from imagination", category: "Decorative Wall Coverings", title: "South Coast Diaries", image: southCoast, alt: "Illustrated wall covering with plants, prayer flags and hills" },
  { note: "lines in motion", category: "Surface Art on Canvas", title: "An Ode to Zubeen Garg", image: zubeen, alt: "Line portrait on a small canvas beside dense hand-lettering" },
  { note: "wall-scale dreams", category: "Illustrated Wall Print", title: "A Slice of North East India", image: northEast, alt: "Local Foods kiosk with an illustrated black and white wall print" },
  { note: "stories on fabric", category: "Chromatic Labyrinth Hardcover", title: "Journal Cover", image: journalCover, alt: "Hardcover journal with a bright, patterned cover" },
  { note: "a thought in colour", category: "Wearable Tee", title: "Pop Noise", image: popNoise, alt: "White T-shirt with a dense, colourful doodle print" },
  { note: "ink & rhythm in public", category: "The Vibe on Canvas", title: "Lavanya", image: lavanya, alt: "Illustrated mountain valley with a river, flowers and prayer flags" },
  { note: "made from imagination", category: "Book cover", title: "Pages from the Diary of a Small Town Girl", image: smallTownGirl, alt: "Book cover with a phoenix and flowing doodles" },
  { note: "lines in motion", category: "Art you can wear", title: "Monochrome Tracks — All-Over Print", image: monochromeTracks, alt: "Man on a railway track wearing a black and white all-over print T-shirt" },
];

export const brandMarks: BrandMark[] = [
  { title: "Ashtangis Yogshala", description: "Sacred Geometry & Traditional Yoga Sanctuary", tag: "Wellness", image: ashtangis },
  { title: "Jenie's Mascara", description: "Boutique Hair & Makeup Artistry", tag: "Lifestyle", image: jenies },
  { title: "Yo'frost Frozen Yogurt", description: "Artisanal Swirl & Fruity Dessert Bar", tag: "Lifestyle", image: yofrost },
  { title: "Foodie's — For the love of food", description: "Culinary Brand & Gastronomic Identity", tag: "Lifestyle", image: foodies },
  { title: "Bunker's Nite — Comedy Times", description: "Stand-Up Comedy Club & Live Nightlife", tag: "Media", image: bunkers },
  { title: "Eco Leaf Monogram “C”", description: "Sustainable Living & Botanical Venture", tag: "Wellness", image: ecoLeaf },
  { title: "IMVA — Indian Music Video Awards", description: "National Music & Visual Arts Honors", tag: "Media", image: imva },
  { title: "Assam Cultural & Media Emblem", description: "Regional Broadcast, Cinema & Folk Identity", tag: "Cultural", image: assamEmblem },
  { title: "OK! NE", description: "Northeast Youth Culture & Digital Voice", tag: "Media", image: okNe },
  { title: "Shergaon Folk Quest", description: "Cultural Heritage & Mountain Folk Festival", tag: "Cultural", image: shergaon },
];

export const spaces: ArtCard[] = [
  { note: "a thought in colour", category: "Rhythm in Colour", title: "Triptych Canvas Installation", image: triptych, alt: "Three bright music-themed canvases on a white wall" },
  { note: "made from imagination", category: "Local Foods - High Contrast Pop Counter", title: "Interior Dining Counter Mural", image: counterMural, alt: "Restaurant counter wrapped in yellow, black and white artwork" },
  { note: "lines in motion", category: "Surface Art on Canvas", title: "A Roll Through Time", image: rollThroughTime, alt: "Orange wall mural of four dancers holding rolls, with a steam train and old Guwahati buildings, above a row of chairs" },
  { note: "wall-scale dreams", category: "Local Foods - Northeast Flavourscape", title: "Exterior Storefront Facade Art", image: storefront, alt: "Storefront wall covered in black, white, red and green artwork" },
  { note: "stories on fabric", category: "Heartland of Hills & Rivers", title: "Architectural Interior Wall Art", image: lavanya, alt: "Illustrated mountain valley with a river, flowers and prayer flags" },
  // The reference image captions the next two "Wearable Tee / Pop Noise" and
  // "The Vibe on Canvas / Lavanya", which do not match the photos. These are
  // plain descriptions until Purple Trope confirms the wording.
  { note: "a thought in colour", category: "Local Foods", title: "Food Counter Art", image: foodsCounter, alt: "Local Foods counter with a long illustrated panel along the front" },
  { note: "ink & rhythm in public", category: "South Coast, Guwahati", title: "South Coast Diaries", image: southCoastCounter, alt: "Counter at South Coast, Guwahati, with yellow and blue murals on the walls behind it" },
  { note: "made from imagination", category: "Local Foods - Counter & Kiosk Wrap", title: "Spatial Hospitality Counter Installation", image: kiosk, alt: "Local Foods kiosk with an illustrated side wall" },
];
