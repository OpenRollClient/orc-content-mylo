import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Berserk",
    es: "Berserk",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Cuchulain sea declarado atacante, tu oponente no podrá declarar bloqueo.",
  flavorText:
    "Cuchulain se transforma en una bestia de guerra y los enemigos huyen como pequeños ratones de campo.",
  behavior: [],
  deferredReason:
    "AttackDeclaration response window only opens for the defending seat, not the attacking player declaring Cuchulain.",
  source: {
    recordId: 8914,
    torSlug: "berserk",
    catalogueName: "berserk",
  },
} satisfies IMyloCardEntry;
