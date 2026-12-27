import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "338",
  name: {
    en: "Duque Owen",
    es: "Duque Owen",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Duque Owen es declarado bloqueador, cambia su fuerza por su coste.",
  flavorText:
    "Un inglés de sangre noble, su misión fue controlar montañeses, pictos e insurrectos de Escocia. Miles fueron sus enemigos, en Irlanda, Gales...¿su recompensa? un linaje real que llegaría a la corte del Rey Arturo.",
  behavior: [
    {
      trigger: "block",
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
          dynamicAmount: "self-cost",
        },
      ],
    },
  ],
  source: {
    recordId: 9195,
    torSlug: "duque_owen",
    catalogueName: "duque owen",
  },
} satisfies IMyloCardEntry;
