import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Veil of Rain of Saltvault",
    es: "Velo de lluvia de Bóvedasal",
    de: "Regenschleier von Salzgewölbe",
    fr: "Voile de pluie de Voûte-Saline",
    zh: "盐窖的雨幕术",
    jp: "塩の蔵の雨の帳",
  },
  flavor: {
    en: "Names bloom in salt on the walls. Raindrops blur the border between worlds.",
    es: "Brotan nombres de sal en los muros. La lluvia desdibuja la frontera entre mundos.",
    de: "An den Wänden blühen Namen aus Salz. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Des noms de sel fleurissent sur les murs. La pluie brouille la frontière entre les mondes.",
    zh: "盐花在墙上结成一个个名字。雨滴模糊了两界的边界。",
    jp: "壁に塩が浮き、人の名を描く。雨粒が世界の境をぼかす。",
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
          restrictedKindFlags: ["Totem"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
