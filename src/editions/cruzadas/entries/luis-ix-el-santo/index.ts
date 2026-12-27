import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Luis IX el Santo",
    es: "Luis IX el Santo",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Luis IX El Santo puede atacar cuando entra en juego.",
  flavorText:
    "El último cruzado, entregará su vida en el eterno desierto, como si su alma fuera una ofrenda a la historia.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [],
  source: {
    recordId: 8777,
    torSlug: "luis_ix_el_santo",
    catalogueName: "luis ix el santo",
  },
} satisfies IMyloCardEntry;
