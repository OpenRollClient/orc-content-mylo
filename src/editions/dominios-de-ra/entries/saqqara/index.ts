import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "220",
  name: {
    en: "Saqqara",
    es: "Saqqara",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "resource-cost"],
  abilityNotes: ["Ra #356. Destroy this Totem to cancel an opposing attack."],
  abilityTextEs: "En respuesta a un ataque oponente, puedes desterrar a Saqqara para cancelarlo.",
  flavorText:
    "Miles de glorias se levantaron en la dura tierra del Ken. Saqqara guarda las tumbas de sus primeros reyes y reinas. De los primeros reyes y reinas. De los primeros que la llamaron hogar.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [{ kind: "cancel-ability-or-attack", amount: 1 }],
      activationCosts: [{ kind: "destroy-self", amount: 1 }],
      responseTriggers: ["attack-declaration"],
      triggerFilter: { side: "opposing" },
    },
  ],
  source: {
    recordId: 1968,
    torSlug: "saqqara",
    catalogueName: "saqqara",
  },
} satisfies IMyloCardEntry;
