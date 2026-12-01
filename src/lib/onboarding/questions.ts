import type { BusinessProfile } from "@/lib/api/profile";

type Base = {
  /** Profile field this question fills. */
  field: keyof BusinessProfile;
  /** Short label used on the review screen. */
  label: string;
  /** What Nara says. `{name}` is replaced with the business name. */
  prompt: string;
  hint?: string;
  optional?: boolean;
};

export type Question =
  | (Base & { kind: "text"; placeholder: string })
  | (Base & { kind: "textarea"; placeholder: string; suggestions?: string[] })
  | (Base & { kind: "single"; options: { value: string; label: string }[]; allowOther?: boolean })
  | (Base & { kind: "multi"; options: string[]; max?: number; min?: number })
  | (Base & { kind: "list"; placeholder: string });

export const QUESTIONS: Question[] = [
  {
    field: "businessName",
    kind: "text",
    label: "Business name",
    prompt: "Hi! I'm Nara. Let's get to know your business so every story sounds like you. What's your business called?",
    placeholder: "e.g. Sunrise Bakery",
  },
  {
    field: "businessType",
    kind: "single",
    label: "What you offer",
    prompt: "Nice to meet you, {name}. Do you sell products, offer services, or both?",
    options: [
      { value: "products", label: "Products" },
      { value: "services", label: "Services" },
      { value: "both", label: "Both" },
    ],
  },
  {
    field: "category",
    kind: "single",
    label: "Category",
    prompt: "Which of these describes {name} best?",
    allowOther: true,
    options: [
      "Food & drink",
      "Fashion & accessories",
      "Beauty & skincare",
      "Health & fitness",
      "Professional services",
      "Home & property",
      "Events & entertainment",
      "Education & training",
      "Tech & digital",
    ].map((o) => ({ value: o, label: o })),
  },
  {
    field: "description",
    kind: "textarea",
    label: "Description",
    prompt: "In a sentence or two, what does {name} do?",
    hint: "Write it the way you'd explain it to a new customer.",
    placeholder: "e.g. We bake slow-fermented sourdough and pastries fresh every morning in Lekki.",
  },
  {
    field: "offerings",
    kind: "list",
    label: "Products & services",
    prompt: "What are the main things you sell? Add each one separately. You can add more later.",
    placeholder: "e.g. Classic sourdough loaf",
  },
  {
    field: "audience",
    kind: "textarea",
    label: "Audience",
    prompt: "Who usually buys from you?",
    hint: "Think about age, lifestyle, location or what they care about.",
    placeholder: "e.g. Busy parents and office workers in Lagos who want healthier bread.",
  },
  {
    field: "customerProblems",
    kind: "textarea",
    label: "Customer problems",
    prompt: "What problem or frustration do your customers have before they find you?",
    placeholder: "e.g. Supermarket bread goes stale in a day and upsets their stomach.",
  },
  {
    field: "benefits",
    kind: "textarea",
    label: "Benefits",
    prompt: "And what do they get once they buy from you? How is their life better?",
    placeholder: "e.g. Bread that stays soft for days, is easier to digest and tastes homemade.",
  },
  {
    field: "differentiators",
    kind: "textarea",
    label: "What makes you different",
    prompt: "Why should someone choose {name} over the alternatives?",
    hint: "Only facts you're happy for Nara to mention. Nara won't invent claims.",
    placeholder: "e.g. 24-hour fermentation, no preservatives, delivered before 7am.",
  },
  {
    field: "objections",
    kind: "textarea",
    label: "Common doubts",
    prompt: "What makes people hesitate before buying? This helps Nara answer doubts in your stories.",
    placeholder: "e.g. They think sourdough is too sour or too expensive.",
    optional: true,
  },
  {
    field: "tone",
    kind: "multi",
    label: "Voice",
    prompt: "How should {name} sound? Pick up to 3.",
    options: ["Warm", "Friendly", "Professional", "Playful", "Bold", "Calm", "Luxurious", "Expert", "Inspiring", "Down-to-earth"],
    max: 3,
    min: 1,
  },
  {
    field: "goals",
    kind: "multi",
    label: "Goals",
    prompt: "What do you want your content to achieve?",
    options: ["More sales or orders", "More enquiries", "Brand awareness", "Launch something new", "Build trust", "Grow followers", "Bring customers back"],
    min: 1,
  },
  {
    field: "platforms",
    kind: "multi",
    label: "Platforms",
    prompt: "Last one. Where do you post or want to post?",
    options: ["Instagram", "Facebook", "TikTok", "LinkedIn", "X", "WhatsApp Status"],
    min: 1,
  },
];

export function fillPrompt(prompt: string, name: string) {
  return prompt.replaceAll("{name}", name.trim() || "your business");
}
