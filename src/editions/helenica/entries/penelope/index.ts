import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Penelope",
    es: "Penelope",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si tienes a Ulises en juego, el coste de Penélope es 1.",
  flavorText:
    "Esperando a su marido teje de día y desteje de noche…¿cuánto puede durar el engaño a los usurpadores de Ulises?.",
  behavior: [],
  rules: {
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "none",
        amount: 0,
        selfOnly: 1,
        setCost: 1,
        condition: {
          kind: "controls-named-card",
          cardNameKey: "ulises",
          side: "own",
        },
      },
    ],
  },
  source: {
    recordId: 1535,
    torSlug: "penelope",
    catalogueName: "penelope",
  },
} satisfies IMyloCardEntry;
