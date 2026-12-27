import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Brennos",
    es: "Brennos",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Brennos es Imbloqueable. Para declararlo atacante destruye uno de tus Aliados.",
  flavorText:
    "El Balo llegaría a Roma, su fuerza será imparable, pero su objetivo era simple: una compensación por lo que había perdido.",
  behavior: [],
  rules: {
    flags: ["Unblockable"],
    combat: {
      attackDeclarationCost: {
        kind: "destroy",
        amount: 1,
        target: {
          side: "own",
          area: "single",
          flags: [],
          lineage: "none",
          kindFlags: ["Ally"],
        },
        select: 1,
        asCost: 1,
        maxTargetForce: null,
      },
    },
  },
  source: {
    recordId: 8960,
    torSlug: "brennos",
    catalogueName: "brennos",
  },
} satisfies IMyloCardEntry;
