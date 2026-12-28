import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "282",
  name: {
    en: "Guerrero Etiope",
    es: "Guerrero Etiope",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Guerrero Etiope puede atacar el turno que entra en juego, si lo hace gana 2 a la fuerza y debe ser destruido en la Fase Final.",
  flavorText:
    "Del centro de la madre Africa han llegado, son imparables, indestructibles y fieles a su lider, como leones han de combatir al persa enemigo.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
        {
          kind: "schedule-self-destruction",
          amount: 1,
        },
      ],
      condition: {
        kind: "self-entered-this-turn",
      },
    },
  ],
  source: {
    recordId: 9269,
    torSlug: "guerrero_etiope",
    catalogueName: "guerrero etiope",
  },
} satisfies IMyloCardEntry;
