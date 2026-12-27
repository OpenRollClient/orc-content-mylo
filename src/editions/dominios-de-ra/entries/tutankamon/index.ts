import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Tutankamon",
    es: "Tutankamon",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Tutankamon esté en juego, puedes botar una carta de tu Mazo Castillo para que uno de tus Aliados gane 1 a la fuerza , puedes botar hasta un máximo de 6 cartas por turno.",
  flavorText:
    "El breve reinado del niño rey estuvo lleno de maravillas, tesoros, glorias, hechizos, magias y esplendores extraños, que el mundo simplemente nunca pudo ver otra vez.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 6,
      activationCosts: [
        {
          kind: "mill-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1769,
    torSlug: "tutankamon",
    catalogueName: "tutankamon",
  },
} satisfies IMyloCardEntry;
