import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Hermes",
    es: "Hermes",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "The defender may pass. A legal block declaration commits to blocking Hermes and gives the attacker the final choice among eligible blockers. Only the chosen blocker pays declaration costs.",
  ],
  rules: {
    combat: {
      attackerChoosesBlocker: 1,
    },
  },
  source: {
    legacyId: "hermes_el_reto",
    catalogueName: "HERMES",
  },
} satisfies IMyloLocalCardEntry;
