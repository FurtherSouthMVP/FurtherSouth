import type { ImageMetadata } from "astro";
import group from "./group.jpg";
import martin from "./martin.jpg";
import musicalChairs from "./musical_chairs.jpg";
import neoJoy from "./neo_joy.jpg";

const trickTrait = {
  name: "TrickTrait",
  profile: "https://www.furtrack.com/user/TrickTrait/fursuiting",
};

const icedLemon = {
  name: "Iced_lemon10",
  profile: "https://www.furtrack.com/user/Iced_lemon10/fursuiting",
};

export interface Photo {
  src: ImageMetadata;
  alt: string;
  photographer: { name: string; profile: string };
  source: string;
}

export const photos: Photo[] = [
  {
    src: neoJoy,
    alt: "Neo and Joy on the main stage under purple lights",
    photographer: trickTrait,
    source: "https://www.furtrack.com/p/1751444",
  },
  {
    src: group,
    alt: "Fursuiters posing together for the Further South 2026 group photo",
    photographer: icedLemon,
    source: "https://www.furtrack.com/p/1750982",
  },
  {
    src: musicalChairs,
    alt: "Fursuiters circling a row of chairs during a game of musical chairs",
    photographer: icedLemon,
    source: "https://www.furtrack.com/p/1751069",
  },
  {
    src: martin,
    alt: "A fursuiter in a yellow jacket raising both paws from an inflatable ring",
    photographer: trickTrait,
    source: "https://www.furtrack.com/p/1751436",
  },
];
