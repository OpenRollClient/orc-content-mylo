import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Capitan Imperial",
    es: "Capitan Imperial",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Capitán Imperial entra en juego, todos los aliados en la Línea de Defensa oponente, pasan a la Línea de Ataque.",
  flavorText:
    "Suya es una misión única, proteger al emperador, aunque esto le cueste su alma.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Defense"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Defense"],
          toZone: "attack",
        },
      ],
    },
  ],
  source: {
    recordId: 8760,
    torSlug: "capitan_imperial",
    catalogueName: "capitan imperial",
  },
} satisfies IMyloCardEntry;
