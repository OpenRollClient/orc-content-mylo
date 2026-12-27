import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Espada del Abismo",
    es: "Espada del Abismo",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Espada del Abismo sólo puede ser portada por un Aliado de raza Sombra. Su portador es indestructible y gana 1 a la fuerza.",
  flavorText:
    "La espada de los fomores, con su temible filo ha acabado a muchos juntos.",
  rules: {
    protectionFlags: ["BearerIndestructible"],
    equipGate: {
      lineage: "shadow",
    },
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8919,
    torSlug: "espada_del_abismo",
    catalogueName: "espada del abismo",
  },
} satisfies IMyloCardEntry;
