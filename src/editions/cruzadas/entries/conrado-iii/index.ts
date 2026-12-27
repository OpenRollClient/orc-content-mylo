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
  deferredReason:
    "CannotAttack and maxBlockCount: 2 are supported, but ConditionKind.SourceBlocking cannot distinguish blocking 2 attackers from blocking 1 attacker to gate Force doubling.",
  source: {
    recordId: 8775,
    torSlug: "conrado_iii",
    catalogueName: "conrado iii",
  },
} satisfies IMyloCardEntry;
