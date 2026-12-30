import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Unicornio Sidhe",
    es: "Unicornio Sidhe",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["Daana Anniversary. Unblockable. Two Gold for three Force."],
  abilityTextEs: "Unicornio Sidhe es Imbloqueable.",
  flavorText: "Plateadas criaturas recorren el país bajo el mar.",
  rules: {
    flags: ["Unblockable"],
  },
  source: {
    recordId: 8935,
    torSlug: "unicornio_sidhe",
    catalogueName: "unicornio sidhe",
  },
} satisfies IMyloCardEntry;
