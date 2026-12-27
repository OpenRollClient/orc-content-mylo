import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "El Oscuro Hades",
    es: "El Oscuro Hades",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 5,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando El Oscuro Hades entra en juego, puedes colocar un Aliado oponente en tu Línea de defensa. Durante este turno, debe ser declarado atacante. Si no es destruido, al final del turno vuelve a la Línea de Defensa oponente.",
  flavorText: "Soy la sombra, soy tu dolor, soy el camino al más allá…",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["AttackOnEntry"],
          combatFlags: ["MustAttack"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1519,
    torSlug: "el-oscuro-hades",
    catalogueName: "el oscuro hades",
  },
} satisfies IMyloCardEntry;
