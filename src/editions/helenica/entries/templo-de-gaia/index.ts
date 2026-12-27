import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "215",
  name: {
    en: "Templo de Gaia",
    es: "Templo de Gaia",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Templo de Gaia esté en juego, todos tus Aliados de raza Héroe no pueden ser afectados por Talismánes.",
  flavorText:
    "Bajo los siete cielos, la humanidad se desarrolla, una madre reza por sus hijos.",
  rules: {
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 0,
        lineage: "hero",
        flags: ["GrantsImmuneTalismans"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1727,
    torSlug: "templo-de-gaia",
    catalogueName: "templo de gaia",
  },
} satisfies IMyloCardEntry;
