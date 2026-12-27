import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "173",
  name: {
    en: "Morfeo",
    es: "Morfeo",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes destruir a Morfeo para que los jugadores muestren su mano hasta el final del turno.",
  flavorText:
    "Infinitos son mis sueños, infinitas mis historias; en tus ojos, puedo verlo todo.",
  behavior: [],
  deferredReason:
    "Requires a continuous until-end-of-turn exposed-hand state for both players (RevealCards is one-shot).",
  source: {
    recordId: 1685,
    torSlug: "morfeo",
    catalogueName: "morfeo",
  },
} satisfies IMyloCardEntry;
