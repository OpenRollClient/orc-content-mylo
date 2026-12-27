import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "The Poet",
    es: "El Poeta",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "restrict-actions"],
  abilityNotes: [
    "On entry, name a card.",
    "Prevent plays of the named card while the Poet remains in play.",
  ],
  abilityTextEs:
    "Cuando entra en juego, nombra una carta para que no pueda ser jugada mientras El Poeta esté en juego.",
  flavorText:
    "Regalemos un recuerdo para aquel que fue creado en el misterio del silencio.",
  behavior: [],
  deferredReason: "Keep a named card banned while this card remains in play.",
  source: {
    recordId: 1313,
    torSlug: "el-poeta",
    catalogueName: "el poeta",
    unityArtworkId: 437,
  },
} satisfies IMyloCardEntry;
