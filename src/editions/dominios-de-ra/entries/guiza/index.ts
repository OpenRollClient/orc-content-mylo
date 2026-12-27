import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Guiza",
    es: "Guiza",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Guiza entra en juego, todos los Aliados pierden su Habilidad y son barajados. Mientras esté en juego, no se pueden jugar Aliados. En su Fase de Vigilia, cualquier jugador puede pagar 3 Oros para que uno de sus Tótem se considere un Aliado con fuerza igual a su coste hasta la Fase Final. Carta Única.",
  flavorText:
    "El complejo sistema de pirámides creado en honor de Kéfren y Micerinos, los más grandes faraones de la cuarta dinastía. Un legado de misterio cubrirá para siempre la tierra del Ken",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "any",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "any",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          newKind: "ally",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          dynamicAmount: "target-cost",
          duration: "turn",
          restoreZone: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
      unlimitedUses: 1,
      activator: "any",
    },
  ],
  rules: {
    flags: ["Unique"],
    auras: [
      {
        side: "any",
        restrictionFlags: ["NoAllies"],
      },
    ],
  },
  source: {
    recordId: 1815,
    torSlug: "guiza",
    catalogueName: "guiza",
  },
} satisfies IMyloCardEntry;
