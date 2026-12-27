import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "214",
  name: {
    en: "Longsword",
    es: "Espada Larga",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "attack-or-block", "resource-cost"],
  abilityNotes: ["Attacking with the bearer requires a payment of 2 Gold."],
  abilityTextEs:
    "Para que el portador de Espada Larga pueda atacar, debe pagar 2 de oro.",
  flavorText:
    "Se justa espada mía, yo seré noble y que el destino nos permita hacer el bien.",
  behavior: [],
  deferredReason: "Apply a Weapon's attack cost to its bearer.",
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1490,
    torSlug: "espada-larga",
    catalogueName: "espada larga",
    unityArtworkId: 614,
  },
} satisfies IMyloCardEntry;
