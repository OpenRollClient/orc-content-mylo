import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Virrey Setau",
    es: "Virrey Setau",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido por una Habilidad oponente, puedes subir a Virrey Setau a tu Mano para prevenirlo.",
  flavorText:
    "El gobernador tiene una dura tarea, mantener la ciudad de Keshnu unida, a pesar de los sacerdotes que hacen lo posible por derrocar al faraón.",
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
          kind: "return-self-to-hand",
          amount: 1,
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1844,
    torSlug: "virrey-setau",
    catalogueName: "virrey setau",
  },
} satisfies IMyloCardEntry;
