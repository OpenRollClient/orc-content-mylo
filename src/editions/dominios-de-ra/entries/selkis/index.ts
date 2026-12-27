import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "149",
  name: {
    en: "Selkis",
    es: "Selkis",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Selkis esté en tu Línea de Defensa, los Aliados en juego no pueden aumentar su fuerza. En su Fase de Vigilia, tu oponente puede pagar 2 Oros para poner a Selkis en tu Línea de Ataque.",
  flavorText:
    "La dama escorpión es inmune al veneno, es la bendición del desierto, la salvación de los viajeros perdidos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Defense"],
          toZone: "attack",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
      activator: "opposing",
      condition: {
        kind: "source-in-defense",
      },
    },
  ],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        noForceGains: 1,
        condition: {
          kind: "source-in-defense",
        },
      },
    ],
  },
  source: {
    recordId: 1897,
    torSlug: "selkis",
    catalogueName: "selkis",
  },
} satisfies IMyloCardEntry;
