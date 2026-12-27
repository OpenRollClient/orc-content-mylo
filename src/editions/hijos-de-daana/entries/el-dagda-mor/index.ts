import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "El Dagda Mor",
    es: "El Dagda Mor",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, elige entre ver las 2 cartas superiores de tu Mazo Castillo y devolverlas en el mismo orden o barajar un Aliado de tu Cementerio en tu Mazo Castillo.",
  flavorText:
    "Suyas son las artes, el conocimiento, magia, profecía y regeneración; uno de los altos reyes de los Tuatha De Danaan.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          modes: [
            {
              label: "look-top-2-castle",
              operations: [
                {
                  kind: "reveal-cards",
                  amount: 2,
                  target: {
                    side: "own",
                    area: "all",
                    lineage: "none",
                    flags: [],
                    zones: ["Castle"],
                  },
                  fromZones: ["Castle"],
                },
              ],
            },
            {
              label: "shuffle-graveyard-ally",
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
                    kindFlags: ["Ally"],
                  },
                  fromZones: ["Graveyard"],
                  toZone: "castle",
                  placement: "castle-shuffle",
                },
              ],
            },
          ],
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 8859,
    torSlug: "el_dagda_mor",
    catalogueName: "el dagda mor",
  },
} satisfies IMyloCardEntry;
