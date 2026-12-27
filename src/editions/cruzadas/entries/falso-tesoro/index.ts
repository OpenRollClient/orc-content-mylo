import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Falso Tesoro",
    es: "Falso Tesoro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Anula un Talismán oponente que genere oros.",
  flavorText:
    "El engaño para los invasores, sólo baratijas y una muerte segura.",
  behavior: [],
  deferredReason:
    "Requires filtering the pending CardPlay to only Talismans whose operations generate Gold; IMyloDuelCardFilterConfig cannot inspect operation kinds.",
  source: {
    recordId: 8772,
    torSlug: "falso_tesoro",
    catalogueName: "falso tesoro",
  },
} satisfies IMyloCardEntry;
