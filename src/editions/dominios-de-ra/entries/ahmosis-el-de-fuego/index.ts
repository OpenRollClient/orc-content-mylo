import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Ahmosis el de Fuego",
    es: "Ahmosis el de Fuego",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Ahmosis el de Fuego esté en tu Línea de Defensa, tus Aliados ganan 1 a la fuerza. En respuesta a que sea afectado por una Habilidad oponente, puedes pagar 2 Oros para anular esa Habilidad y subir esta carta a tu Mano.",
  flavorText:
    "Soy el gran guerrero de Horus, yo, hijo de Abana. No soy un rey, ni un soldado, soy un Faraón, quien se me oponga, se opone a los dioses.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 2,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["AllPlay"],
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
          },
        },
      ],
      responseTriggers: ["card-play", "ability-activation"],
      triggerFilter: {
        side: "opposing",
      },
      responseAffectsSelf: 1,
    },
  ],
  rules: {
    forceModifiers: [
      {
        condition: "all-own-allies",
        amount: 1,
        lineage: "none",
        conditionGate: {
          kind: "source-in-defense",
        },
      },
    ],
  },
  source: {
    recordId: 1843,
    torSlug: "ahmosis-el-de-fuego",
    catalogueName: "ahmosis el de fuego",
  },
} satisfies IMyloCardEntry;
