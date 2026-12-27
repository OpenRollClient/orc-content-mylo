import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "190",
  name: {
    en: "Fuegos Fatuos",
    es: "Fuegos Fatuos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destruye un Tótem oponente en juego.",
  flavorText:
    "No sigas las luces del pantano, te llevarán a una muerte segura.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9047,
    torSlug: "fuegos_fatuos",
    catalogueName: "fuegos fatuos",
  },
} satisfies IMyloCardEntry;
