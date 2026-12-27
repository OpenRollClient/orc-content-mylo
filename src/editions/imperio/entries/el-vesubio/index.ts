import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "049",
  name: {
    en: "El Vesubio",
    es: "El Vesubio",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente juegue o active una carta que destruya sus Oros, ésta es anulada o destruida. Tu oponente bota 3 cartas.",
  flavorText:
    "Las llamas consumen lo que fue Pompeya, miles de historias, perdidas en el tiempo.",
  behavior: [],
  deferredReason:
    "Requires inspecting the pending opposing card or ability to verify it destroys its controller own Golds; IMyloDuelCardFilterConfig cannot match by operation semantics.",
  source: {
    recordId: 8842,
    torSlug: "el_vesubio",
    catalogueName: "el vesubio",
  },
} satisfies IMyloCardEntry;
