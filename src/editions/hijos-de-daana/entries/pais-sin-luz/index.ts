import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Pais sin Luz",
    es: "Pais sin Luz",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados de raza Sombra sea destruido o desterrado, puedes robar tantas cartas como coste tenga el Aliado.",
  flavorText: "El país de las sombras eternas, el hogar de mil demonios.",
  behavior: [],
  deferredReason:
    "Destroyed clause works via OtherDestroyed + TargetCost, but there is no OtherBanished trigger passing the banished Shadow Ally for TargetCost.",
  source: {
    recordId: 8928,
    torSlug: "pais_sin_luz",
    catalogueName: "pais sin luz",
  },
} satisfies IMyloCardEntry;
