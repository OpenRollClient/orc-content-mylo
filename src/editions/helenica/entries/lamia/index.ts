import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "187",
  name: {
    en: "Lamia",
    es: "Lamia",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Lamia es declarado bloqueador, el Aliado oponente atacante pierde 1 a la fuerza.",
  flavorText: "Cruel, llena de rabia, tu sangre beberá si descuidas tus pasos.",
  behavior: [],
  deferredReason:
    "Trigger.Block does not pass the blocked attacking Ally as target to apply -1 Force.",
  source: {
    recordId: 1699,
    torSlug: "lamia",
    catalogueName: "lamia",
  },
} satisfies IMyloCardEntry;
