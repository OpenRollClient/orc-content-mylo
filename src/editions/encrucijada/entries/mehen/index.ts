import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "341",
  name: {
    en: "Mehen",
    es: "Mehen",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Mehen es anulado o afectado por una habilidad en respuesta, tu oponente debe destruir uno de sus Aliados.",
  flavorText:
    "Te destruiré si intentas entrar en este bote sin ser invitado, soy el protector de Ra, y nadie me ha derrotado jamás.",
  behavior: [],
  deferredReason:
    "Requires a WhenCountered/WhenAffectedByResponse trigger forcing the opponent to choose and destroy one of their own Allies.",
  source: {
    recordId: 9328,
    torSlug: "mehen",
    catalogueName: "mehen",
  },
} satisfies IMyloCardEntry;
