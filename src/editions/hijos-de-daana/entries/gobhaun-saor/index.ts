import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "173",
  name: {
    en: "Gobhaun Saor",
    es: "Gobhaun Saor",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Gobhaun Saor sea declarado bloqueador, puedes tomar un Talismán de coste 2 de tu Cementerio y barajarlo en tu Mazo Castillo.",
  flavorText:
    "Nadie es más sabio que el gobernador Saor, sus respuestas son buscadas hasta por los grandes dioses.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Talisman"],
            maxCost: 2,
            minCost: 2,
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9030,
    torSlug: "gobhaun_saor",
    catalogueName: "gobhaun saor",
  },
} satisfies IMyloCardEntry;
