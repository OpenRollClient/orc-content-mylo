import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Veil of Rain of Silverwake",
    es: "Velo de lluvia de Surcoplata",
    de: "Regenschleier von Silberwasser",
    fr: "Voile de pluie de Sillage-d’Argent",
    zh: "银波湾的雨幕术",
    jp: "銀波の入江の雨の帳",
  },
  flavor: {
    en: "Oars write silver across the dark. Raindrops blur the border between worlds.",
    es: "Los remos trazan plata en la oscuridad. La lluvia desdibuja la frontera entre mundos.",
    de: "Ruder zeichnen Silber ins Dunkel. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Les rames tracent des traits d’argent dans le noir. La pluie brouille la frontière entre les mondes.",
    zh: "船桨在夜色里划出银痕。雨滴模糊了两界的边界。",
    jp: "櫂が闇に銀の筋を引く。雨粒が世界の境をぼかす。",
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
  cost: 1,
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
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
