import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "290",
  name: {
    en: "Bocan",
    es: "Bocan",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Bocan esté en juego, en tu Fase de Vigilia, sólo una vez por turno, si todos tus Aliados son de Raza Sombra, tu oponente bota 2 cartas.",
  flavorText:
    "Nadie ha visto su rostro, pero su maldad ha quedado más que clara en las noches sin luna.",
  behavior: [],
  deferredReason:
    "Vigil activation gated on all controlled Allies being Shadow lineage (EMyloDuelConditionKind has no zero-off-lineage / universal lineage predicate).",
  source: {
    recordId: 9147,
    torSlug: "bocan",
    catalogueName: "bocan",
  },
} satisfies IMyloCardEntry;
