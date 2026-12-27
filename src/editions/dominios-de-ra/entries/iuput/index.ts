import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "183",
  name: {
    en: "Iuput",
    es: "Iuput",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Iuput entra en juego, puedes tomar hasta tres Aliados de raza Sacerdote de su Cementerio y barajarlos en tu Mazo Castillo.",
  flavorText:
    "¡Oh! Cuando viene mi señora, con su corazón en las manos, la tomo en el mío, me pierdo en sus brazos, mi corazón se llena de la alegría divina porque soy suyo y ella es mía.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "priest",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 3,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1931,
    torSlug: "iuput",
    catalogueName: "iuput",
  },
} satisfies IMyloCardEntry;
