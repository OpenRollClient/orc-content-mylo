import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Disloyal",
    es: "Desleal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish"],
  abilityNotes: ["Banish an opposing Ally."],
  abilityTextEs: "Destierra un Aliado oponente.",
  flavorText:
    "Los traidores se esconden en las esquinas de la corte, sólo el exilio podrá limpiar su alma corrupta.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1319,
    torSlug: "desleal",
    catalogueName: "desleal",
    unityArtworkId: 443,
  },
} satisfies IMyloCardEntry;
