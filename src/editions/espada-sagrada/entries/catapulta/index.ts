import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "218",
  name: {
    en: "Catapult",
    es: "Catapulta",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "discard"],
  abilityNotes: ["When the bearer is blocked, the opponent discards 1."],
  abilityTextEs:
    "Si su portador es bloqueado, tu oponente se descarta de 1 carta.",
  flavorText:
    "La tecnología sirve al hombre, las batallas deben ser libradas con la esperanza de un futuro mejor.",
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  behavior: [
    {
      trigger: "bearer-was-blocked",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1494,
    torSlug: "catapulta",
    catalogueName: "catapulta",
    unityArtworkId: 618,
  },
} satisfies IMyloCardEntry;
