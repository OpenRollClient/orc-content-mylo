import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Kiya",
    es: "Kiya",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Kiya entra en juego, puedes mirar las cuatro cartas superiores de tu Mazo Castillo y devolverlas en el orden que quieras. En respuesta a la Fase Final, puedes desterrar a Kiya para robar 2 cartas.",
  flavorText:
    "Jovial doncella, ¡qué sabes del futuro? Dime si hay oportunidad de conquistar el mundo, dime si puedes ver gloria en nuestros futuros.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 4,
          fromZones: ["Castle"],
          placement: "castle-top",
        },
      ],
      optional: 1,
    },
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1785,
    torSlug: "kiya",
    catalogueName: "kiya",
  },
} satisfies IMyloCardEntry;
