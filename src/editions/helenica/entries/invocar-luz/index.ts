import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Invocar Luz",
    es: "Invocar Luz",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismánes, genera 2 oros para ambos jugadores hasta el final del turno. Carta única.",
  flavorText:
    "Brilla desde mi interior, aleja a los fantasmas de la noche y a los miedos del futuro.",
  behavior: [],
  deferredReason:
    "Requires generating 2 virtual Gold simultaneously for both players (Operation.GenerateGold only credits controller seatId).",
  source: {
    recordId: 1560,
    torSlug: "invocar-luz",
    catalogueName: "invocar luz",
  },
} satisfies IMyloCardEntry;
