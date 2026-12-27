import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "354",
  name: {
    en: "Aguilas Azules",
    es: "Aguilas Azules",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que todos tus aliados sean declarados atacantes, ganan 1 a la fuerza.",
  flavorText:
    "Los animales sagrados atacaran a las sombras, aun a costa de su propia vida.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Attack"],
          },
        },
      ],
      responseTriggers: ["attack-declaration"],
      triggerFilter: {
        side: "own",
      },
      allAttacking: 1,
    },
  ],
  source: {
    recordId: 9211,
    torSlug: "aguilas_azules",
    catalogueName: "aguilas azules",
  },
} satisfies IMyloCardEntry;
