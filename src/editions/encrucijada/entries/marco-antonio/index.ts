import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "240",
  name: {
    en: "Marco Antonio",
    es: "Marco Antonio",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "mega-real",
  cost: 2,
  force: 3,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Única. Tus demás Aliados de raza Héroe ganan 1 a la fuerza. No se pueden jugar Talismanes.",
  flavorText:
    "César Augusto, yo te desafío. No tendré piedad contigo, entraré en Roma, seré emperador, seré el heredero justo de César. Las legiones tan sólo aguardan mi comando.",
  rules: {
    restrictions: [
      {
        side: "any",
        flags: ["NoTalismans"],
      },
    ],
    flags: ["Unique"],
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 1,
        lineage: "hero",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9227,
    torSlug: "marco_antonio",
    catalogueName: "marco antonio",
  },
} satisfies IMyloCardEntry;
