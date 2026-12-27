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
  cost: 3,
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
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["RequiresDefending"],
            zones: ["Defense"],
            kindFlags: ["Ally"],
            lineageFlags: ["Eternal", "Priest"],
          },
          fromZones: ["Defense"],
          toZone: "hand",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1930,
    torSlug: "jarha",
    catalogueName: "jarha",
  },
} satisfies IMyloCardEntry;
