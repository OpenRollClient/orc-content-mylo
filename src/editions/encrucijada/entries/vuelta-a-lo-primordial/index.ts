import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "262",
  name: {
    en: "Vuelta a Lo Primordial",
    es: "Vuelta a Lo Primordial",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Única. Todos los jugadores eligen una carta de cada tipo que tengan en juego, todas las demás cartas pierden su habilidad y son barajadas. Cada jugador roba o descarta cartas de su Mano hasta tener 8 cartas.",
  flavorText:
    "¿No era eso lo que buscabas? ¿Descubrir el origen, el principio de todo? Pues bien, ahí está. Eres parte del barro prímigenio de la vida.",
  behavior: [],
  deferredReason:
    "Requires each player keeping one permanent per card kind, suppressing and shuffling all others, and adjusting both hands to 8 cards.",
  source: {
    recordId: 9249,
    torSlug: "vuelta_a_lo_primordial",
    catalogueName: "vuelta a lo primordial",
  },
} satisfies IMyloCardEntry;
