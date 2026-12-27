import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Aliento de Anubis",
    es: "Aliento de Anubis",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Pon en juego un Aliado de tu Cementerio reduciendo su coste en 2.",
  flavorText:
    'El señor de las tierras del oeste entró en la sala y pronunció sus palabras: "Las puertas de Akeru se abren para ti, las puertas de Geb se abren para ti, te marchas cuando Anubis te llama".',
  behavior: [],
  deferredReason:
    "Requires a single-use Graveyard play charging the chosen Graveyard Ally cost reduced by 2 via PendingChoice.",
  source: {
    recordId: 1806,
    torSlug: "aliento-de-anubis",
    catalogueName: "aliento de anubis",
  },
} satisfies IMyloCardEntry;
