import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "217",
  name: {
    en: "Esfinge de Guiza",
    es: "Esfinge de Guiza",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, puedes pagar 3 Oros para que Esfinge de Guiza se considere un Aliado bloqueador de fuerza igual a su coste, no puedes jugar esta Habilidad si tienes Aliados en juego. En la Fase Final, si permanece en juego, vuelve a la Línea de Apoyo.",
  flavorText:
    "Soy los ojos que todo lo ven, lo justo y lo demoníaco; lo negativo, y lo sagrado. Nadie me puede mirar diciendo mentiras.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 3,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          newKind: "ally",
          target: {
            side: "own",
            area: "all",
            flags: ["SelfOnly"],
            lineage: "none",
          },
          dynamicAmount: "self-cost",
          duration: "turn",
          restoreZone: 1,
          cardFlags: ["BlockOnly"],
        },
      ],
      responseTriggers: ["attack-declaration"],
      triggerFilter: {
        side: "opposing",
      },
      condition: {
        kind: "max-own-allies-in-play",
        count: 0,
      },
    },
  ],
  source: {
    recordId: 1965,
    torSlug: "esfinge-de-guiza",
    catalogueName: "esfinge de guiza",
  },
} satisfies IMyloCardEntry;
