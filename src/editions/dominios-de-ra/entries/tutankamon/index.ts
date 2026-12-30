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
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "mill", "draw"],
  abilityNotes: [
    "Relatos de Dominios de Ra. Four boosts per turn. Optional final draw with two Allies at Force three or higher.",
  ],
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
      usesPerTurn: 4,
      alsoDuringCombat: 1,
      activationCosts: [
        {
          kind: "mill-self",
          amount: 1,
        },
      ],
    },
    {
      trigger: "end-turn",
      goldCost: 0,
      condition: { kind: "min-own-allies-in-play", count: 2, minForce: 3 },
      operations: [{ kind: "draw", amount: 1, optional: 1, fromZones: "castle" }],
    },
  ],
  source: {
    recordId: 1769,
    torSlug: "tutankamon",
    catalogueName: "tutankamon",
  },
} satisfies IMyloCardEntry;
