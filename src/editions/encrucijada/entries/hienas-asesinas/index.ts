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
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Ra #050. Allies ignore Force adjustments for the turn."],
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
          captureTargets: 1,
          target: { side: "any", area: "all", kindFlags: ["Ally"], lineage: "none", flags: [] },
          aura: { side: "any", kindFlags: ["Ally"], ignoreForce: 1 },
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
