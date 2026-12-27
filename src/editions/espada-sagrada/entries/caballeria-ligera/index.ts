import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "150",
  name: {
    en: "Light Cavalry",
    es: "Caballería Ligera",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["This Ally can block 2 attacking Allies."],
  abilityTextEs: "Caballería Ligera puede bloquear a dos Aliados atacantes.",
  flavorText:
    "Los hombres a caballo son lo mejor del ejército de Arturo, inspirados por Percival, ellos enfrentarían a cualquier adversario por su rey.",
  rules: {
    combatFlags: ["CanBlockMultiple"],
    maxBlockCount: 2,
  },
  behavior: [],
  source: {
    recordId: 1426,
    torSlug: "caballeria-ligera",
    catalogueName: "caballeria ligera",
    unityArtworkId: 550,
  },
} satisfies IMyloCardEntry;
