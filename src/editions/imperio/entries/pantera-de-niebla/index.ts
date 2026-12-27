import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Pantera de Niebla",
    es: "Pantera de Niebla",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Pantera de Niebla esté en juego, tu oponente sólo puede declarar ataque con 2 o más Aliados.",
  flavorText:
    "En los bosques de Britania nos estaba esperando, créanme cuando les digo que jamás entren solos en esos bosques eternos.",
  rules: {
    auras: [
      {
        side: "opposing",
        kindFlags: ["Ally"],
        combatFlags: ["CannotAttackAlone"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8822,
    torSlug: "pantera_de_niebla",
    catalogueName: "pantera de niebla",
  },
} satisfies IMyloCardEntry;
