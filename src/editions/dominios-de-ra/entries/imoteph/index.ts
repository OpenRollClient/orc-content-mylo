import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Imoteph",
    es: "Imoteph",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Imoteph entra en juego, nombra una carta. Esa carta y todas sus copias pierdan su Habilidad mientras Imoteph esté en juego. En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 2 Oros para buscar un Tótem en tu Mazo Castillo o en tu Cementerio y ponerlo en tu Mano. En respuesta a que Imoteph salga del juego por una Habilidad oponente, puedes botar 3 cartas para prevenirlo. Carta Única.",
  flavorText:
    "La tierra tiene un ritmo. Si lo aprendes, lo sientes y lo respetas, tendrás pleno control sobre tu obra, tus pensamientos y tu poder.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-card-name",
        },
        {
          kind: "apply-aura",
          amount: 1,
          useName: 1,
          aura: {
            side: "any",
            suppress: 1,
          },
          duration: "while-source-in-play",
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: ["Castle", "Graveyard"],
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
          },
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "departure",
        },
      ],
      responseTriggers: ["destruction", "banish", "shuffle", "leave-play"],
      responseByOpponent: 1,
      responseSelfOnly: 1,
      unlimitedUses: 1,
      activationCosts: [
        {
          kind: "mill-self",
          amount: 3,
        },
      ],
    },
  ],
  rules: {
    flags: ["Unique"],
  },
  source: {
    recordId: 1776,
    torSlug: "imoteph",
    catalogueName: "imoteph",
  },
} satisfies IMyloCardEntry;
