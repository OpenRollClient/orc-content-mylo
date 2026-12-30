import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "307",
  name: {
    en: "Muro de Espinas",
    es: "Muro de Espinas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: ["Flash"],
  abilityFamilies: ["cancel-or-suppress", "move-or-reorder", "resource-cost"],
  abilityNotes: ["Ra #256. Counter an opposing Ally to hand unless the opponent pays two Gold."],
  abilityTextEs:
    "En respuesta a que un Aliado entre en juego, su propietario debe pagar 2 Oros, si no lo hace debe devolver ese Aliado a su Mano.",
  flavorText:
    "Los espinos del desierto escuchan mi llamado, no dejarán que escapes, maldito persa. Ahora conocerás el poder de un verdadero mago.",
  rules: { flags: ["Flash"] },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "opponent-choice",
          amount: 1,
          punisherCost: { kind: "gold", amount: 2 },
          fallbackOperations: [{ kind: "counter-play", amount: 1, toZone: "hand" }],
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: { side: "opposing", kindFlags: ["Ally"] },
    },
  ],
  source: {
    recordId: 9294,
    torSlug: "muro_de_espinas",
    catalogueName: "muro de espinas",
  },
} satisfies IMyloCardEntry;
