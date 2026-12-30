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
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: [
    "LBPB25-32. Double the Force of a friendly Ally and grant evasion this turn. It cannot attack on your next turn.",
  ],
  abilityTextEs:
    "En respuesta a que Cuchulain sea declarado atacante, tu oponente no podrá declarar bloqueo.",
  flavorText:
    "Cuchulain se transforma en una bestia de guerra y los enemigos huyen como pequeños ratones de campo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 1,
          dynamicAmount: "double-force",
          duration: "turn",
          target: { side: "own", area: "single", lineage: "none", kindFlags: ["Ally"], flags: [] },
        },
        {
          kind: "grant-flags",
          amount: 1,
          duration: "turn",
          cardFlags: ["Unblockable"],
          target: { side: "own", area: "single", lineage: "none", kindFlags: ["Ally"], flags: [] },
        },
        {
          kind: "grant-flags",
          amount: 1,
          duration: "turn",
          protectionFlags: ["CannotAttack"],
          timing: "next-regroup",
          target: { side: "own", area: "single", lineage: "none", kindFlags: ["Ally"], flags: [] },
        },
      ],
    },
  ],
  source: {
    recordId: 8914,
    torSlug: "berserk",
    catalogueName: "berserk",
  },
} satisfies IMyloCardEntry;
