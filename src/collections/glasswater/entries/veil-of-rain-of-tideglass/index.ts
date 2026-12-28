import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Veil of Rain of Tideglass",
    es: "Velo de lluvia de Mareavidrio",
    de: "Regenschleier von Flutglas",
    fr: "Voile de pluie de Verremarée",
    zh: "潮镜台的雨幕术",
    jp: "潮鏡台の雨の帳",
  },
  flavor: {
    en: "Each tide uncovers another mirror. Raindrops blur the border between worlds.",
    es: "Cada marea descubre otro espejo. La lluvia desdibuja la frontera entre mundos.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Chaque marée découvre un autre miroir. La pluie brouille la frontière entre les mondes.",
    zh: "每次潮来，又有一面镜子显露。雨滴模糊了两界的边界。",
    jp: "潮が動くたび、また一枚の鏡が現れる。雨粒が世界の境をぼかす。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
