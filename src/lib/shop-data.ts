export type ShopBox = {
  id: string
  name: string
  tagline: string
  description: string
  isPersonalized?: boolean
}

export const curatedBoxes: ShopBox[] = [
  {
    id: "calm",
    name: "Calm & Balance",
    tagline: "For steadier days",
    description:
      "A planned box around stress, mood swings, and the emotional ups and downs of menopause. Not for sale yet.",
  },
  {
    id: "hotflash",
    name: "Hot Flash Relief",
    tagline: "For cooler comfort",
    description:
      "A planned box around hot flashes, night sweats, and the discomfort that can follow you through the day. Not for sale yet.",
  },
  {
    id: "sleep",
    name: "Sleep Support",
    tagline: "For better rest",
    description:
      "A planned box around sleep during the hormonal transition. Not for sale yet.",
  },
  {
    id: "gut",
    name: "Digestive Wellness",
    tagline: "For everyday comfort",
    description:
      "A planned box around digestive changes such as bloating and sensitivity. Not for sale yet.",
  },
]

export const personalizedBox: ShopBox = {
  id: "personalized",
  name: "Personalized Meno Kit",
  tagline: "Built around you",
  description:
    "A quarterly box shaped by your symptoms, your stage, and what you need most right now — updated as you change.",
  isPersonalized: true,
}

export const allBoxes = [...curatedBoxes, personalizedBox]
