import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Berserk",
    es: "Berserk",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Cuchulain sea declarado atacante, tu oponente no podrá declarar bloqueo.",
  flavorText:
    "Cuchulain se transforma en una bestia de guerra y los enemigos huyen como pequeños ratones de campo.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 1,
          restrictionFlags: ["NoBlock"],
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
          duration: "turn",
        },
      ],
      responseTriggers: ["attack-declaration"],
      triggerFilter: {
        side: "own",
        cardNameKey: "cuchulain",
      },
    },
  ],
  source: {
    recordId: 8914,
    torSlug: "berserk",
    catalogueName: "berserk",
  },
} satisfies IMyloCardEntry;
