import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Laegerie",
    es: "Laegerie",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: ["Daana Anniversary. Immediate attack. Any blocker doubles Force this turn."],
  abilityTextEs:
    "En respuesta a que Laegerie sea bloqueado por un Aliado de raza Héroe u Olímpico, Laegerie duplica su fuerza.",
  flavorText:
    "El poderoso gigante acabará con cualquiera que se le oponga, no importa si se trata de un héroe, o de un dios.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "was-blocked",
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
    },
  ],
  source: {
    recordId: 8876,
    torSlug: "laegerie",
    catalogueName: "laegerie",
  },
} satisfies IMyloCardEntry;
