import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "358",
  name: {
    en: "Gwann",
    es: "Gwann",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Dwann este en juego. Tus aliados que porten algun Arma no pueden ser afectados por talismanes oponentes.",
  flavorText:
    "Un averno se esconde en las monta–as del norte, sus hijos se ocultan de la luz, pero a–go extra–o ha comenzado a moverse en los pozos de lava.",
  behavior: [],
  deferredReason:
    "Continuous aura granting immunity to opposing Talismans specifically to own Allies bearing a Weapon (IMyloDuelAuraConfig has no target-requires-weapon filter).",
  source: {
    recordId: 9215,
    torSlug: "gwann",
    catalogueName: "gwann",
  },
} satisfies IMyloCardEntry;
