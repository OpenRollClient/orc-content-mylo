import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Nuada Brazo de Plata",
    es: "Nuada Brazo de Plata",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 5,
  printedKeywords: ["Fury", "Unblockable"],
  abilityFamilies: ["attack-or-block", "destroy", "mill", "choose-mode-or-name"],
  abilityNotes: [
    "Daana Anniversary. Unblockable immediate attacker. On Castle damage choose friendly destruction or mill three.",
  ],
  abilityTextEs:
    "Para que Nuada Brazo de Plata sea declarado atacante o bloqueador, debes destruir uno de tus Aliados.",
  flavorText:
    "El alto Rey guía a los dioses a su victoria, sin embargo tendrá que sufrir antes de conocer la gloria.",
  rules: { flags: ["AttackOnEntry", "Unblockable"] },
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "destroy-own-ally",
              operations: [
                {
                  kind: "destroy",
                  amount: 1,
                  select: 1,
                  target: {
                    side: "own",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                },
              ],
            },
            { label: "mill-three", operations: [{ kind: "mill-self", amount: 3 }] },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 8865,
    torSlug: "nuada_brazo_de_plata",
    catalogueName: "nuada brazo de plata",
  },
} satisfies IMyloCardEntry;
