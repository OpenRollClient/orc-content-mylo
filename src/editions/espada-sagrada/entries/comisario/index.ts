import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "151",
  name: {
    en: "Commissary",
    es: "Comisario",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["banish", "restrict-actions", "draw"],
  abilityNotes: [
    "During your vigil, banish the Commissioner to prevent the opponent from drawing during their turn.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, destierra a Comisario para que tu oponente no pueda robar en su turno.",
  flavorText:
    "El comisario mira al pueblo atacado por enemigos, diezmado por la plaga, pero sabe bien que es la única esperanza de esa pobre gente.",
  behavior: [],
  deferredReason:
    "Keep the draw restriction in force through the opponent's mandatory end-of-turn draw.",
  source: {
    recordId: 1427,
    torSlug: "comisario",
    catalogueName: "comisario",
    unityArtworkId: 551,
  },
} satisfies IMyloCardEntry;
