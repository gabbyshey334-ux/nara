import type { PlatformId } from "@/components/icons/social";

/**
 * Sample stories for the landing page, one per kind of business.
 * All businesses are invented. Photos: public/industries (credits in CREDITS.md).
 */
export type IndustryStory = {
  id: string;
  industry: string;
  business: string;
  platform: PlatformId;
  image: string;
  /** CSS object-position, to keep the subject (and any labels) where we want them. */
  focus?: string;
  headline: string;
  hook: string;
  cta: string;
  /** What a generic caption tool would write for the same post. */
  generic: string;
  /** Nara's full caption, split into the parts it always covers. */
  story: { hook: string; why: string; proof: string; cta: string };
};

export const INDUSTRY_STORIES: IndustryStory[] = [
  {
    id: "jollof",
    industry: "Restaurants",
    business: "Mama Tee's Kitchen",
    platform: "facebook",
    image: "/industries/jollof.webp",
    headline: "Party jollof, any day",
    hook: "The smoky, firewood taste you only get at owambes. Now on a Tuesday.",
    cta: "Order before 11am for lunch",
    generic: "Hot jollof rice available now! Order today 🍛🔥 #food #jollof #lagosfood",
    story: {
      hook: "The smoky, firewood taste you only get at owambes. Now on a Tuesday.",
      why: "We cook every pot slowly over firewood, so the base gets that 'party' flavour a gas cooker can't give.",
      proof: "Our regulars order it for office lunches three times a week.",
      cta: "Order before 11am and it reaches your desk hot by 1pm.",
    },
  },
  {
    id: "salon",
    industry: "Hair & beauty",
    business: "Crown & Coils",
    platform: "tiktok",
    image: "/industries/salon.webp",
    focus: "50% 30%",
    headline: "Braids that don't hurt",
    hook: "Neat cornrows that last six weeks, without the headache on day one.",
    cta: "Book your Saturday slot",
    generic: "Book your braids with us today 💇🏾‍♀️✨ Neat and fast! #braids #hairstylist",
    story: {
      hook: "Neat cornrows that last six weeks, without the headache on day one.",
      why: "Tight braids break your edges. We braid with tension that holds the style, not your scalp.",
      proof: "Clients come back every six weeks, edges intact.",
      cta: "Saturday slots open on Monday. Tap to book yours first.",
    },
  },
  {
    id: "home",
    industry: "Real estate",
    business: "Ikoyi Heights Homes",
    platform: "instagram",
    image: "/industries/home.webp",
    headline: "Light from 7am",
    hook: "A living room that gets the morning sun, so you won't need the lights on until evening.",
    cta: "Book a viewing this weekend",
    generic: "Luxury 3 bedroom apartment for sale in Ikoyi. Call for price. #realestate #lagos #luxury",
    story: {
      hook: "A living room that gets the morning sun, so you won't need the lights on until evening.",
      why: "Floor-to-ceiling windows face east, so it stays bright and cool, and your power bill stays low.",
      proof: "24-hour power, a gym and two parking spaces, all in the service charge.",
      cta: "Viewings this Saturday from 10am. Reply to book a time.",
    },
  },
  {
    id: "serum",
    industry: "Skincare",
    business: "Glow Ritual",
    platform: "instagram",
    image: "/industries/serum.webp",
    headline: "Dark spots, faded",
    hook: "The dark spots your concealer works overtime to hide can fade in eight weeks.",
    cta: "Try it for 30 days",
    generic: "Our vitamin C serum is back in stock ✨ Get yours now! #skincare #glowup",
    story: {
      hook: "The dark spots your concealer works overtime to hide can fade in eight weeks.",
      why: "It's made for melanin-rich skin, so it brightens without the irritation strong acids can cause.",
      proof: "Every batch is tested on darker skin tones before it reaches you.",
      cta: "Try it for 30 days. If it doesn't suit you, we'll refund you.",
    },
  },
  {
    id: "tailor",
    industry: "Tailoring",
    business: "Lagos Loom",
    platform: "whatsapp",
    image: "/industries/tailor.webp",
    focus: "50% 30%",
    headline: "Made to measure, on time",
    hook: "Your outfit, ready two days before the event, not two hours.",
    cta: "Send your measurements",
    generic: "We sew all kinds of styles. Quality work, fast delivery 🧵 #tailor #fashion",
    story: {
      hook: "Your outfit, ready two days before the event, not two hours.",
      why: "We book a fixed number of orders each week, so yours never gets pushed back.",
      proof: "Every order includes a free fitting and adjustments before you pay the balance.",
      cta: "Send your measurements on WhatsApp to lock in December.",
    },
  },
  {
    id: "coffee",
    industry: "Cafés",
    business: "Bean & Bloom",
    platform: "instagram",
    image: "/industries/coffee.webp",
    headline: "Your 8am, sorted",
    hook: "A proper flat white and a quiet table, ten minutes from the third mainland bridge.",
    cta: "Show this post for a free pastry",
    generic: "Start your day with our coffee ☕️ Open 7am daily! #coffee #cafe #lagos",
    story: {
      hook: "A proper flat white and a quiet table, ten minutes from the third mainland bridge.",
      why: "We roast our own beans weekly, so you taste the coffee, not the bitterness.",
      proof: "Fast Wi-Fi, power at every seat and no one rushing you out.",
      cta: "Show this post at the counter this week for a free pastry.",
    },
  },
  {
    id: "perfume",
    industry: "Fragrance",
    business: "Oud Atelier",
    platform: "facebook",
    image: "/industries/perfume.webp",
    headline: "Still there at midnight",
    hook: "Spray it at 8am. Get asked what you're wearing at midnight.",
    cta: "Get the 10ml sample set",
    generic: "Long lasting perfumes available 🔥 All scents in stock. DM for price #perfume",
    story: {
      hook: "Spray it at 8am. Get asked what you're wearing at midnight.",
      why: "Our oils are blended in higher concentrations, so you need two sprays, not ten.",
      proof: "One 50ml bottle lasts most customers four months.",
      cta: "Not sure which scent is you? Start with the 10ml sample set.",
    },
  },
];
