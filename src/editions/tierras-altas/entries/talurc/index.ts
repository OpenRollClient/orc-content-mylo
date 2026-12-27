import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "291",
  name: {
    en: "Talurc",
    es: "Talurc",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 1,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Talurc esté en juego, en Guerra de Talismanes debes destruir uno de tus Aliados. Si no lo haces, Talurc es desterrado.",
  flavorText:
    "Si tengo que llamar a los dioses de la sangre para seguir mi reinado, lo haré feliz, soy un rey, no puedo darme el lujo de tener alma.",
  behavior: [
    {
      trigger: "talisman-war",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "destroy",
              operations: [
                {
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
                },
              ],
            },
            {
              label: "banish",
              operations: [
                {
                  kind: "banish",
                  amount: 1,
                  target: {
                    side: "own",
                    area: "all",
                    flags: ["SelfOnly"],
                    lineage: "none",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 9148,
    torSlug: "talurc",
    catalogueName: "talurc",
  },
} satisfies IMyloCardEntry;
