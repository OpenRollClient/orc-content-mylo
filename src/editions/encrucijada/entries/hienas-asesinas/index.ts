import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "266",
  name: {
    en: "Hienas Asesinas",
    es: "Hienas Asesinas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cancela todos los efectos permanentes hasta la Fase Final.",
  flavorText:
    "Sus risas te llaman al abismo, son las grandes predadoras de esta llanura. Ni siquiera los grandes ejércitos se salvan de su ataque, por las noches son peores que el acero.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            suspendContinuous: 1,
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9253,
    torSlug: "hienas_asesinas",
    catalogueName: "hienas asesinas",
  },
} satisfies IMyloCardEntry;
