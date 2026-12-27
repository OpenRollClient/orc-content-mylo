import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Red de Gladiador",
    es: "Red de Gladiador",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si el portador de Red de Gladiador no es declarado atacante, los jugadores descartan 1 carta.",
  flavorText: "¿Escuchas tu nombre gladiador?. Es el público tu dueño ahora.",
  behavior: [
    {
      trigger: "bearer-did-not-attack",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8831,
    torSlug: "red_de_gladiador",
    catalogueName: "red de gladiador",
  },
} satisfies IMyloCardEntry;
