import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Sobek",
    es: "Sobek",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Sobek sea declarado bloqueador, tu oponente debe destruir un Aliado declarado atacante.",
  flavorText:
    "Bajo las aguas del caos, una criatura latente por eones, un ser fundamental, ha surgido. Es el dios cocodrilo, voraz, violento. ¡Aniquilará a sus enemigos! ¡Devorará a la serpiente más venenosa!.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: ["RequiresAttacking"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          opponentChooses: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1822,
    torSlug: "sobek",
    catalogueName: "sobek",
  },
} satisfies IMyloCardEntry;
