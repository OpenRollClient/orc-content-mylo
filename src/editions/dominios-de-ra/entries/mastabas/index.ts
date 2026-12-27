import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "219",
  name: {
    en: "Mastabas",
    es: "Mastabas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Mastabas esté en juego, los Aliados Imbloqueables en Línea de Ataque tienen fuerza 0.",
  flavorText:
    "Las primeras honras a Anubis llegaron por la noche, en silencio, como un beso fantasma, en una luna fría, firme en el cielo.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        requiresFlags: ["Unblockable"],
        zones: ["Attack"],
        setForce: 0,
      },
    ],
  },
  source: {
    recordId: 1967,
    torSlug: "mastabas",
    catalogueName: "mastabas",
  },
} satisfies IMyloCardEntry;
