import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Conrado III",
    es: "Conrado III",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Conrado III no puede atacar. Puede bloquear a 2 aliados oponentes, si lo hace duplica su fuerza.",
  flavorText:
    "Joven emperador, ¿qué haces en desierto? ¿buscas respuestas? ¿buscas tu fe perdida? ¿o será que buscas tu destrucción?.",
  behavior: [],
  rules: {
    combat: {
      forceMultiplier: 2,
      minBlocked: 2,
    },
    flags: ["BlockOnly"],
    maxBlockCount: 2,
  },
  source: {
    recordId: 8775,
    torSlug: "conrado_iii",
    catalogueName: "conrado iii",
  },
} satisfies IMyloCardEntry;
