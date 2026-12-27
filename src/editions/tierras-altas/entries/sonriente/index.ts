import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "247",
  name: {
    en: "Sonriente",
    es: "Sonriente",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Sonriente entra en juego, puedes robar 4 cartas. Mientras Sonriente esté en juego, en cada Fase de Agrupación debes descartar 1 carta o botar 3.",
  flavorText:
    "Cuidado con el hombre que ríe en las noches, su poder podría transformarte en una sombra, y su risa enloquecerte sin remedio.",
  behavior: [],
  deferredReason:
    "Each-Regroup mandatory choice (discard 1 or mill 3) requires branch-legality gating so 0 cards in Hand forces milling 3, plus firing on both players Regroup phases.",
  source: {
    recordId: 9104,
    torSlug: "sonriente",
    catalogueName: "sonriente",
  },
} satisfies IMyloCardEntry;
