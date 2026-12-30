import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "182",
  name: {
    en: "Jarha",
    es: "Jarha",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Jarha entra en juego, puedes subir a tu Mano uno de tus Aliados en Línea de Defensa de raza Eterno o Sacerdote.",
  flavorText:
    "Bueno, si Amón quisiera que fuésemos delgados no quisiera que hubiesen platos tan ricos en este mundo.",

  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          optional: 1,
          asCost: 1,
          minCount: 0,
          maxCount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
            kindFlags: ["Ally"],
            zones: ["Defense", "Attack"],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "hand",
        },
        {
          kind: "move-card",
          amount: 1,
          dynamicAmount: "selected-count",
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 1930,
    torSlug: "jarha",
    catalogueName: "jarha",
  },
} satisfies IMyloCardEntry;
