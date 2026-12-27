import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "322",
  name: {
    en: "Caballo de Arrastre",
    es: "Caballo de Arrastre",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Caballo de Arrastre puede atacar en el turno en que entra en juego. Si lo hace y es destruido, tu oponente bota tantas cartas como fuerza tenga este Aliado.",
  flavorText:
    "Los carros eran veloces, ni los poderosos guerreros pictos sabían si eran tirados por bestias mortales o divinas.",
  behavior: [],
  deferredReason:
    "Conditional trigger milling opponent by bearer force only when bearer attacks on its entry turn and is destroyed (BearerLeavesPlay does not expose bearer force or attacked-on-entry state).",
  source: {
    recordId: 9179,
    torSlug: "caballo_de_arrastre",
    catalogueName: "caballo de arrastre",
  },
} satisfies IMyloCardEntry;
