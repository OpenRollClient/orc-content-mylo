import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "160",
  name: {
    en: "Anceo",
    es: "Anceo",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El turno en que Anceo entra en juego, se cancelan todos los modificadores de fuerza.",
  flavorText:
    "Su agilidad y astucia fueron legendarias, como las del mismo Apolo, pero el amor algunas veces puede nublar la razón.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            kindFlags: ["Ally"],
            ignoreForce: 1,
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1672,
    torSlug: "anceo",
    catalogueName: "anceo",
  },
} satisfies IMyloCardEntry;
