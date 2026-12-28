import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "El Gran Zeus",
    es: "El Gran Zeus",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 5,
  force: 5,
  printedKeywords: ["Unique", "Indestructible"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Gran Zeus es indestructible. En tu Fase de Vigilia, sólo una vez por turno, puedes robar hasta 2 cartas. Carta única.",
  flavorText:
    "El padre de los dioses de Olimpo, sus designios guían nuestras pequeñas vidas.",
  rules: {
    flags: ["Indestructible", "Unique"],
  },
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
              label: "draw-1",
              operations: [
                {
                  kind: "draw",
                  amount: 1,
                  fromZones: "castle",
                },
              ],
            },
            {
              label: "draw-2",
              operations: [
                {
                  kind: "draw",
                  amount: 2,
                  fromZones: "castle",
                },
              ],
            },
          ],
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1516,
    torSlug: "el-gran-zeus",
    catalogueName: "el gran zeus",
  },
} satisfies IMyloCardEntry;
