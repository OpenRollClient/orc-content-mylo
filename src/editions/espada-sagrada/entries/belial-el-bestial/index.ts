import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "033",
  name: {
    en: "Belial the Beastly",
    es: "Belial el Bestial",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Belial gains 1 Force for every Faerie you have in play."],
  abilityTextEs:
    "Belial, El Bestial, gana + 1 a la fuerza por cada faerie que tengas en juego.",
  flavorText:
    "Avalon y el Infierno están unidos por derecho feudal, el príncipe de las mentiras tiene muchas caras: actúa como consejero de Mordred, amante de Morgana…y padre de Merlín, pero su verdadera agenda es un misterio.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-ally",
        amount: 1,
        lineage: "faerie",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1309,
    torSlug: "belial-el-bestial",
    catalogueName: "belial el bestial",
    unityArtworkId: 433,
  },
} satisfies IMyloCardEntry;
