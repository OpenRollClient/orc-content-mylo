import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "164",
  name: {
    en: "Fu Hi",
    es: "Fu Hi",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [
    "In Mythos this prevents the selected attacker's Castle damage, including overflow. Force still determines combat defeats.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          duration: "turn",
          preventAttackDamage: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            kindFlags: ["Ally"],
            battleParticipant: 1,
          },
        },
      ],
    },
  ],
  rules: {
    flags: ["BattleOnly"],
  },
  source: {
    legacyId: "fu_hi_el_reto",
    catalogueName: "FU HI",
  },
} satisfies IMyloLocalCardEntry;
