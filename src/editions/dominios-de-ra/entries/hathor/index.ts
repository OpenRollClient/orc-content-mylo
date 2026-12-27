import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Hathor",
    es: "Hathor",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Hathor entra en juego, puedes tomar un Aliado oponente de coste 2 y ponerlo en tu Línea de Defensa. Este Aliado debe ser declarado atacante. Si en la Fase Final no fue destruido, vuelve a la Línea de Ataque oponente.",
  flavorText:
    "Diosa madre, esposa y compañera al mismo tiempo. Diosa de la alegría, las fiestas, la embriaguez, la danza y el amor.",
  behavior: [],
  deferredReason:
    "Requires letting the stolen Ally attack on the steal turn despite summoning sickness and returning it to the opposing Attack line at EndTurn.",
  source: {
    recordId: 1827,
    torSlug: "hathor",
    catalogueName: "hathor",
  },
} satisfies IMyloCardEntry;
