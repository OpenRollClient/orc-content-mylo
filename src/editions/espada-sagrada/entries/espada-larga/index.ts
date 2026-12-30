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
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "draw"],
  abilityNotes: ["TKPB25-03. Add one Force to the bearer and draw twice on entry."],
  abilityTextEs: "Para que el portador de Espada Larga pueda atacar, debe pagar 2 de oro.",
  flavorText: "Se justa espada mía, yo seré noble y que el destino nos permita hacer el bien.",
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  rules: { forceModifiers: [{ condition: "bearer", amount: 1, lineage: "none" }] },
  behavior: [{ trigger: "enter", goldCost: 0, operations: [{ kind: "draw", amount: 2 }] }],
  source: {
    recordId: 1490,
    torSlug: "espada-larga",
    catalogueName: "espada larga",
    unityArtworkId: 614,
  },
} satisfies IMyloCardEntry;
