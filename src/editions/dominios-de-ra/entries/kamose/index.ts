import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "164",
  name: {
    en: "Kamose the Warrior",
    es: "Kamose el Guerrero",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["mill", "protection", "move-or-reorder"],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a botar cartas de tu Mazo Castillo por una Habilidad oponente, puedes destruir a Kamose para anular esa Habilidad.",
  flavorText:
    "¿Quieres abusar de mi pueblo? ¿Destrozar mis obras? ¿Beber de mi sangre? ¡Muerte a ti, traidor, usurpador, asedino! La tierra del Ken es para los egipcios.",
  rules: { cardNameKey: "kamose-el-guerrero" },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        { kind: "mill-self", amount: 2 },
        { kind: "mill-opponent", amount: 2 },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [{ kind: "prevent-effect", amount: 0, preventKind: "departure" }],
      responseTriggers: ["destruction", "banish", "shuffle", "leave-play"],
      triggerFilter: { side: "own", kindFlags: ["Ally"], excludeSelf: 1, nameWord: "guerrero" },
      activationCosts: [{ kind: "shuffle-self-into-castle", amount: 1 }],
    },
  ],
  source: {
    recordId: 1912,
    torSlug: "kamose",
    catalogueName: "kamose",
  },
} satisfies IMyloCardEntry;
