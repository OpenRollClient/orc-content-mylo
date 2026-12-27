import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "214",
  name: {
    en: "Debod",
    es: "Debod",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados de raza Sacerdote en Línea de Defensa sea destruido, puedes destruir a Debob para prevenirlo.",
  flavorText:
    "Debob, una pequeña meseta situada en la Baja Nubia sobre la orilla oeste del río Nilo, fue el lugar donde se lanzó desde principios del siglo ll A.C. El santuario dedicado a la diosa Isis y al dios Amón.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "priest",
        zones: ["Defense"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1962,
    torSlug: "debod",
    catalogueName: "debod",
  },
} satisfies IMyloCardEntry;
