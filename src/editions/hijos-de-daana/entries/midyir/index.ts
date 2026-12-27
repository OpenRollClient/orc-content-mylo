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
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Midyir puede portar más de un Arma, si lo hace es Imbloqueable.º",
  flavorText:
    "El de la cabellera roja; suya es la guerra y el fulgor de la vida, jamás perderá lo que es suyo.",
  rules: {
    flags: ["UnlimitedWeapons"],
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "has-attached-weapon",
          count: 2,
        },
        grantedCardFlags: ["Unblockable"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8860,
    torSlug: "midyir",
    catalogueName: "midyir",
  },
} satisfies IMyloCardEntry;
