import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Slaugh",
    es: "Slaugh",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras tengas 2 o más copias de Slaugh en juego, no se podrán jugar Aliados de raza Olímpico.",
  flavorText:
    "La unión de criaturas perversas, los Glaugh no perdonarán ni a los dioses.",
  rules: {
    restrictions: [
      {
        side: "any",
        flags: ["NoAllies"],
        lineage: "olympian",
        condition: {
          kind: "controls-named-card",
          count: 2,
          side: "own",
          cardNameKey: "slaugh",
        },
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8881,
    torSlug: "slaugh",
    catalogueName: "slaugh",
  },
} satisfies IMyloCardEntry;
