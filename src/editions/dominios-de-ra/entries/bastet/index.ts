import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Bastet",
    es: "Bastet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: [
    "Ra #120. Attack immediately. Other friendly Eternals gain one Force and can also attack on entry.",
  ],
  abilityTextEs:
    "Bastet puede atacar cuando entra en juego. Mientras Bastet esté en juego, tus demás Aliados de raza Eterno ganan 1 a la fuerza y pueden atacar cuando entran en juego.",
  flavorText:
    "Salvaje dama, dame tu dulzura, tu vitalidad y fuerza. Desata tu terrible ira sobre mis enemigos y aniquila a aquellos que desprecian tu creación.",
  rules: {
    flags: ["AttackOnEntry"],
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 1,
        lineage: "eternal",
        flags: ["GrantsAttackOnEntry"],
      },
    ],
  },
  source: {
    recordId: 1757,
    torSlug: "bastet",
    catalogueName: "bastet",
  },
} satisfies IMyloCardEntry;
