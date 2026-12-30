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
  abilityFamilies: ["choose-mode-or-name", "look-or-reveal", "move-or-reorder"],
  abilityNotes: [
    "Daana Anniversary. Once in Vigil reorder the top two or recycle exactly two cards.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, elige entre ver las 2 cartas superiores de tu Mazo Castillo y devolverlas en el mismo orden o barajar un Aliado de tu Cementerio en tu Mazo Castillo.",
  flavorText:
    "Suyas son las artes, el conocimiento, magia, profecía y regeneración; uno de los altos reyes de los Tuatha De Danaan.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "look-top-2-castle",
              operations: [
                {
                  kind: "look-and-reorder",
                  amount: 2,
                  fromZones: ["Castle"],
                  placement: "castle-top",
                  target: { side: "own", area: "all", flags: [], lineage: "none" },
                },
              ],
            },
            {
              label: "recycle-two",
              condition: { kind: "min-zone-count", zones: ["Graveyard"], side: "own", count: 2 },
              operations: [
                {
                  kind: "search-zone",
                  amount: 2,
                  minCount: 2,
                  maxCount: 2,
                  fromZones: ["Graveyard"],
                  toZone: "castle",
                  placement: "castle-shuffle",
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["IncludeGold"],
                    lineage: "none",
                    kindFlags: ["Any"],
                    zones: ["Graveyard"],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 8859,
    torSlug: "el_dagda_mor",
    catalogueName: "el dagda mor",
  },
} satisfies IMyloCardEntry;
