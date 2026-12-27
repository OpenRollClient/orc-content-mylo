import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "252",
  name: {
    en: "Aedan Mac Gabrain",
    es: "Aedan Mac Gabrain",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Aedán Mac Gabráin esté en juego, tus demás Aliados de Raza Defensor ganan 2 a la fuerza.",
  flavorText:
    "Libre nací y así moriré, no me importa contra quién deba combatir, sea un hombre, una bestia o un imperio.",
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 2,
        lineage: "defender",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9109,
    torSlug: "aedan_mac_gabrain",
    catalogueName: "aedan mac gabrain",
  },
} satisfies IMyloCardEntry;
