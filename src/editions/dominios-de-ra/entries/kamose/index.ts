import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "164",
  name: {
    en: "Kamose",
    es: "Kamose",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a botar cartas de tu Mazo Castillo por una Habilidad oponente, puedes destruir a Kamose para anular esa Habilidad.",
  flavorText:
    "¿Quieres abusar de mi pueblo? ¿Destrozar mis obras? ¿Beber de mi sangre? ¡Muerte a ti, traidor, usurpador, asedino! La tierra del Ken es para los egipcios.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
      ],
      responseTriggers: ["card-play", "ability-activation"],
      triggerFilter: {
        side: "opposing",
      },
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      responseOperations: ["mill-opponent", "mill-opponent-by-destroyed-force"],
    },
  ],
  source: {
    recordId: 1912,
    torSlug: "kamose",
    catalogueName: "kamose",
  },
} satisfies IMyloCardEntry;
