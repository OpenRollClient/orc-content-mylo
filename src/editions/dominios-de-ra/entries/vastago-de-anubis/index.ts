import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "187",
  name: {
    en: "Vastago de Anubis",
    es: "Vastago de Anubis",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la declaración de ataque oponente, puedes subir a Vástago de Anubis a tu Mano para subir a la Mano un Aliado declarado atacante.",
  flavorText:
    "La muerte está hoy en mis ojos como cuando un enfermo sana, como cuando se camina después de la enfermedad. La muerte está hoy en mis ojos como aroma de mirra; como cuando baja la vela del barco un día de viento.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          fromZones: ["Attack"],
          toZone: "hand",
        },
      ],
      activationCosts: [
        {
          kind: "return-self-to-hand",
          amount: 1,
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 1935,
    torSlug: "vastago-de-anubis",
    catalogueName: "vastago de anubis",
  },
} satisfies IMyloCardEntry;
