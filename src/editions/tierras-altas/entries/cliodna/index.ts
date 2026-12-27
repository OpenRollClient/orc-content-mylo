import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "282",
  name: {
    en: "Cliodna",
    es: "Cliodna",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes ver la primera carta de tu Mazo Castillo. Si es un Aliado, puedes ponerlo en tu mano, si no, la carta es barajada.",
  flavorText:
    "La hermosa señora de los mundos perdidos derrama lágrimas de alegría al recordar las canciones, los besos y los amantes que ha dejado atrás.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          minCount: 0,
          maxCount: 1,
          optional: 1,
          matchZone: "hand",
          missZone: "castle",
          missPlacement: "castle-shuffle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 9139,
    torSlug: "cliodna",
    catalogueName: "cliodna",
  },
} satisfies IMyloCardEntry;
