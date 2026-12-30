import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Tancredo",
    es: "Tancredo",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Three Gold in both printed editions. Double Force on declaration."],
  abilityTextEs: "Si Tancredo es declarado atacante, duplica su fuerza.",
  flavorText:
    "Suyo será el dominio de Jerusalén, el halcón del desierto buscará a cada uno de sus enemigos, serán alimento para las aves.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          duration: "turn",
          dynamicAmount: "double-force",
        },
      ],
    },
  ],
  source: {
    recordId: 8782,
    torSlug: "tancredo",
    catalogueName: "tancredo",
  },
} satisfies IMyloCardEntry;
