import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "153",
  name: {
    en: "Hike",
    es: "Hike",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes desterrar a Hike para que un Aliado oponente deba ser declarado atacante el próximo turno.",
  flavorText:
    "Soy la magia, la medicina, cada uno de ustedes, hombres de ciencia y curación, seré su guía contra la ignorancia y la muerte.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "until-next-turn",
          combatFlags: ["MustAttack"],
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1901,
    torSlug: "hike",
    catalogueName: "hike",
  },
} satisfies IMyloCardEntry;
