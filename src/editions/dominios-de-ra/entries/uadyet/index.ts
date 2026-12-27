import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Uadyet",
    es: "Uadyet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de vigilia, sólo una vez por turno, puedes tomar una carta de Aliado de raza Faraón o Eterno de tu Cementerio y bajarlo con tu Mazo Castillo.",
  flavorText:
    'Te recuerdo diosa mía: eras el símbolo la corona roja del Norte, y el ojo izquierdo del dios sol. Aparecías como el valor de la luz del sol. Recibías del apelativo de ""dama del cielo", hoy sólo soy un reflejo de esos tiempos, quisiera estar contigo, en el pasado.',
  behavior: [
    {
      trigger: "activate",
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
            kindFlags: ["Ally"],
            lineageFlags: ["Eternal", "Pharaoh"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1833,
    torSlug: "uadyet",
    catalogueName: "uadyet",
  },
} satisfies IMyloCardEntry;
