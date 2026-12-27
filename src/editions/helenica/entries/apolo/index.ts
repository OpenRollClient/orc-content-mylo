import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Apolo",
    es: "Apolo",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Apolo entra en juego, se cancelan todos los modificadores a la fuerza. Mientras Apolo esté en juego, no se podrán jugar ni activar modificadores a la fuerza.",
  flavorText: "Tuyos son los dones de la juventud, la canción y la belleza.",
  behavior: [],
  deferredReason:
    "Requires cancelling all active Force modifiers on entry and continuously banning Force-modifying plays and activations while in play.",
  source: {
    recordId: 1520,
    torSlug: "apolo",
    catalogueName: "apolo",
  },
} satisfies IMyloCardEntry;
