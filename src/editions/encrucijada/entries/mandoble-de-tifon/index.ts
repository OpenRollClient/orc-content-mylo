import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "361",
  name: {
    en: "Mandoble de Tifon",
    es: "Mandoble de Tifon",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "move-or-reorder"],
  abilityNotes: [
    "Ra #351. Bearer gains two Force even while defending. Shuffle the bearer into its Castle at turn end if it attacked.",
  ],
  abilityTextEs:
    "El portador de Mandoble de Tifón gana 2 a la fuerza cuando ataca. Si el portador de Mandoble de Tifón ataca y no es destruido, barájalo en el Mazo Castillo en la Fase Final.",
  flavorText:
    "Los griegos igualaron a Tifón con Seth y construyeron esta preciosa arma, que acabaría con la vida de diez mil invasores.",
  rules: {
    forceModifiers: [
      {
        amount: 2,
        condition: "bearer",
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Defense", "Attack"],
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            bearerOnly: 1,
          },
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      condition: {
        kind: "bearer-attacked",
      },
    },
  ],
  source: {
    recordId: 9348,
    torSlug: "mandoble_de_tifon",
    catalogueName: "mandoble de tifon",
  },
} satisfies IMyloCardEntry;
