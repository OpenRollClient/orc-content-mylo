import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Catacumbas",
    es: "Catacumbas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Reduce opposing elusive or protected Allies by two Force, once per Ally."],
  abilityTextEs:
    "Mientras tengas Catacumbas en juego, los Aliados oponentes imbloqueables no hacen daño a tu Mazo Castillo.",
  flavorText: "Si he de esconder mi fe, también he de esconder a mi pueblo.",
  rules: {
    auras: [
      {
        side: "opposing",
        kindFlags: ["Ally"],
        requiresFlags: ["Unblockable", "Unbanishable", "Indestructible"],
        matchAnyFlag: 1,
        forceDelta: -2,
      },
    ],
  },
  source: {
    recordId: 8835,
    torSlug: "catacumbas",
    catalogueName: "catacumbas",
  },
} satisfies IMyloCardEntry;
