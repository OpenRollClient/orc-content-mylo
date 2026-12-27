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
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras tengas Catacumbas en juego, los Aliados oponentes imbloqueables no hacen daño a tu Mazo Castillo.",
  flavorText: "Si he de esconder mi fe, también he de esconder a mi pueblo.",
  behavior: [
    {
      trigger: "opponent-attack",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["RequiresUnblockable", "RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "combat",
          protectionFlags: ["ProtectedFromDamage"],
        },
      ],
    },
  ],
  source: {
    recordId: 8835,
    torSlug: "catacumbas",
    catalogueName: "catacumbas",
  },
} satisfies IMyloCardEntry;
