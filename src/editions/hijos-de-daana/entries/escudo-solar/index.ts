import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "137",
  name: {
    en: "Escudo Solar",
    es: "Escudo Solar",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Escudo Solar sólo puede ser portada por Gobniu. Su portador gana 4 a la fuerza y es imbloqueable.",
  flavorText:
    "El mejor acero, lo prometo, por la honra del mejor herrero: Bobniu.",
  rules: {
    equipGate: {
      lineage: "none",
      cardNameKey: "gobniu",
    },
    flags: ["BearerUnblockable"],
    forceModifiers: [
      {
        condition: "bearer",
        amount: 4,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8994,
    torSlug: "escudo_solar",
    catalogueName: "escudo solar",
  },
} satisfies IMyloCardEntry;
