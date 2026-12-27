import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "160",
  name: {
    en: "Duke Thurk Bloodline",
    es: "Duque Thurk Bloodline",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "Thurk can attack only if you also declare 2 other Dragons as attackers.",
  ],
  abilityTextEs:
    "Sólo puede atacar, si designas como atacantes a otros 2 Dragones.",
  flavorText:
    "Un señor sin reino, un hombre sin honor, un alma hecha cenizas, afila su espada para luchar contra los Caballeros. No le importa el destino de su pueblo, sólo le importa su venganza.",
  behavior: [],
  deferredReason:
    "CannotAttackAlone enforces only 1 co-attacker of any lineage rather than requiring 2 other Dragon co-attackers.",
  source: {
    recordId: 1436,
    torSlug: "duque-thurk-bloodline",
    catalogueName: "duque thurk bloodline",
    unityArtworkId: 560,
  },
} satisfies IMyloCardEntry;
