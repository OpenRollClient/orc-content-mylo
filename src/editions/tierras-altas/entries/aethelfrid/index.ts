import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "298",
  name: {
    en: "Aethelfrid",
    es: "Aethelfrid",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Aethelfrid puede bloquear Aliados Imbloqueables. Si lo hace, duplica su fuerza.",
  flavorText:
    "El gran monarca sajón rompió todas las fronteras, en su heroico reinado venció a cientos de enemigos.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          dynamicAmount: "double-force",
          duration: "turn",
        },
      ],
      triggerFilter: {
        unblockable: 1,
      },
    },
  ],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
  source: {
    recordId: 9155,
    torSlug: "aethelfrid",
    catalogueName: "aethelfrid",
  },
} satisfies IMyloCardEntry;
