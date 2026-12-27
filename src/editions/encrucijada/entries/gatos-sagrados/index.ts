import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "351",
  name: {
    en: "Gatos Sagrados",
    es: "Gatos Sagrados",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tu oponente juega una habilidad que afecte unos de tus Tótem en juego, cancela esta habilidad y pon el Tótem en tu Línea de Defensa considéralo uno de tus Aliados de igual fuerza que su coste por el resto del juego.",
  flavorText:
    "El templo de Budasti estaba lleno de ellos, los mismos romanos aprendieron a amar a estos pequeños felinos.",
  behavior: [],
  deferredReason:
    "Requires cancelling an opposing ability targeting an own Totem and permanently animating that Totem into an Ally with Force equal to its Gold cost.",
  source: {
    recordId: 9338,
    torSlug: "gatos_sagrados",
    catalogueName: "gatos sagrados",
  },
} satisfies IMyloCardEntry;
