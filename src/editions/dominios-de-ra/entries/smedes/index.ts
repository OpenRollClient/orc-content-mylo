import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Smedes",
    es: "Smedes",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Smedes entra en juego, puedes destruir uno de tus Aliados de fuerza 4 o más para que Smedes gane 3 a la fuerza permanentemente.",
  flavorText:
    "Seré Faraón cuando nadie quiera tomar las armas, lluvias de sangre caerán sobre mis enemigos. ¡Dioses de lo alto, contemplen al hombre más fuerte de todo Egipto!.",
  behavior: [],
  deferredReason:
    "Requires gating the +3 permanent Force grant strictly on actually destroying an own Ally of Force 4 or more.",
  source: {
    recordId: 1846,
    torSlug: "smedes",
    catalogueName: "smedes",
  },
} satisfies IMyloCardEntry;
