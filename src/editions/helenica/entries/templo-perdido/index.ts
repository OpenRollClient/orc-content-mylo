import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "218",
  name: {
    en: "Templo Perdido",
    es: "Templo Perdido",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Templo Perdido esté en juego, los jugadores no pueden declarar ataque.",
  flavorText:
    "Muchos dioses se han levantado, muchos más cayeron, es cierto…nadie ha de gobernar para siempre.",
  rules: {
    restrictions: [
      {
        side: "any",
        flags: ["NoAttack"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1730,
    torSlug: "templo-perdido",
    catalogueName: "templo perdido",
  },
} satisfies IMyloCardEntry;
