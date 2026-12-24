import type { PlatformId } from "@/components/icons/social";

/**
 * The three before/after demonstrations from the founder's brief (section 5).
 * Before/after wording is the founder's own; keep it word for word.
 * These are short demonstrations, not full generated outputs.
 * Photos: public/examples (supplied by the founder, 24 Dec 2026).
 */
export type Example = {
  id: "jewellery" | "ankara" | "bread";
  business: string;
  kind: string;
  platform: PlatformId;
  image: string;
  /** CSS object-position for the photo. */
  focus: string;
  /** One line on the storytelling direction Nara took. */
  approach: string;
  before: string;
  after: string[];
};

export const EXAMPLES: Example[] = [
  {
    id: "jewellery",
    business: "Ìlẹ̀kẹ̀ Jewels",
    kind: "Jewellery business",
    platform: "instagram",
    image: "/examples/coral-beads.webp",
    focus: "50% 50%",
    approach: "Speaks to how the piece makes you feel, not just what it is.",
    before: "New jewellery collections available! We sell beautiful necklaces, bracelets and earrings. Send us a DM to order.",
    after: [
      "Some pieces don't need a special occasion. They become the reason you feel special.",
      "The necklace that completes your outfit. The earrings that make a simple look stand out. Sometimes, it's the smallest detail that changes everything.",
      "Find your next favourite piece with us.",
    ],
  },
  {
    id: "ankara",
    business: "Owambe Threads",
    kind: "Ankara fashion business",
    platform: "facebook",
    image: "/examples/ankara-dresses.webp",
    focus: "50% 40%",
    approach: "Opens with a moment every guest at an owambe will recognise.",
    before: "Beautiful Ankara outfits available! Different designs and sizes. Affordable prices. DM to order.",
    after: [
      "You know that feeling when you walk into an owambe and your outfit has already made its introduction before you say a word?",
      "That's the beauty of finding the right Ankara style.",
      "Whether it's a wedding, family celebration or a special outing, the right outfit gives you another reason to show up confidently.",
      "Let's find your next favourite look.",
    ],
  },
  {
    id: "bread",
    business: "Iya Bisi's Agege Bread",
    kind: "Agege bread business",
    platform: "whatsapp",
    image: "/examples/bread-loaf.webp",
    focus: "50% 50%",
    approach: "Uses a little humour about a habit everyone shares at breakfast.",
    before: "Fresh Agege bread available! Soft, delicious and freshly baked. Order now.",
    after: [
      "You said you'll eat just one slice. Now you're wondering how the last piece disappeared.",
      "That soft middle, the golden outside and the perfect combination with tea, akara or fried egg.",
      "Some breakfasts just need good Agege bread.",
    ],
  },
];

export const example = (id: Example["id"]) => EXAMPLES.find((e) => e.id === id)!;
