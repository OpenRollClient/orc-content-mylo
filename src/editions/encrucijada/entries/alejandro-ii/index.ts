import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "241",
  name: {
    en: "Alejandro II",
    es: "Alejandro II",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: ["Indestructible", "Fury"],
  abilityFamilies: ["protection", "attack-or-block"],
  abilityNotes: ["Leyendas PB 4.0 p. 92. Attacks on entry and cannot be destroyed or countered."],
  abilityTextEs: "Indestructible. No puede ser anulado.",
  flavorText:
    "Soy el vencedor de la guerra más cruda, no una que se batalle con armas y caballeros. Una que se combate en el alma del pueblo; soy un Faraón, un rey y un griego. Pero el Nilo y su gente son mi responsabilidad, aunque sé que ellos han de matarme un día.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
    flags: ["Indestructible", "AttackOnEntry"],
  },
  source: {
    recordId: 9228,
    torSlug: "alejandro_ii",
    catalogueName: "alejandro ll",
  },
} satisfies IMyloCardEntry;
