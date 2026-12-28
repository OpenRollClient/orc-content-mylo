import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Deep Diver of Tideglass",
    es: "Buzo del abismo de Mareavidrio",
    de: "Tiefentaucher von Flutglas",
    fr: "Plongeur des abysses de Verremarée",
    zh: "潮镜台的深潜者",
    jp: "潮鏡台の深淵の潜り手",
  },
  flavor: {
    en: "Each tide uncovers another mirror. A single tug means home.",
    es: "Cada marea descubre otro espejo. Un tirón significa volver a casa.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Ein Ruck heißt Heimkehr.",
    fr: "Chaque marée découvre un autre miroir. Une secousse signifie le retour.",
    zh: "每次潮来，又有一面镜子显露。拉一下绳子，就是回家。",
    jp: "潮が動くたび、また一枚の鏡が現れる。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
