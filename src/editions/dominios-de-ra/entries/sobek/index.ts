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
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "destroy"],
  abilityNotes: [
    "Relatos de Dominios de Ra. Cannot attack. A surviving blocker removes an opposing Ally in the final phase.",
  ],
  abilityTextEs:
    "En respuesta a que Sobek sea declarado bloqueador, tu oponente debe destruir un Aliado declarado atacante.",
  flavorText:
    "Bajo las aguas del caos, una criatura latente por eones, un ser fundamental, ha surgido. Es el dios cocodrilo, voraz, violento. ¡Aniquilará a sus enemigos! ¡Devorará a la serpiente más venenosa!.",
  rules: { protectionFlags: ["CannotAttack"] },
  behavior: [
    {
      trigger: "each-end-turn",
      goldCost: 0,
      condition: { kind: "source-blocked-this-turn" },
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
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
