import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Midyir",
    es: "Midyir",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: ["Fury", "Unblockable"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["Daana Anniversary. Immediate attack without blockers. Standard weapon capacity."],
  abilityTextEs: "Midyir puede portar más de un Arma, si lo hace es Imbloqueable.º",
  flavorText:
    "El de la cabellera roja; suya es la guerra y el fulgor de la vida, jamás perderá lo que es suyo.",
  rules: { flags: ["AttackOnEntry", "Unblockable"] },
  source: {
    recordId: 8860,
    torSlug: "midyir",
    catalogueName: "midyir",
  },
} satisfies IMyloCardEntry;
