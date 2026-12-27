import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "142",
  name: {
    en: "Piedras Azules",
    es: "Piedras Azules",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Tus demás Tótems no pueden ser destruidos.",
  flavorText:
    "Stonhenge en su primera etapa, de todos los reinos venían a adorar estas magníficas rocas traídas desde el fantástico mundo de las hadas.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Totem"],
        excludeSelf: 1,
        cardFlags: ["Indestructible"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8999,
    torSlug: "piedras_azules",
    catalogueName: "piedras azules",
  },
} satisfies IMyloCardEntry;
