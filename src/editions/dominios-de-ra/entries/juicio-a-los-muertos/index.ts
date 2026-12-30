import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Juicio a los Muertos",
    es: "Juicio a los Muertos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "protection", "move-or-reorder", "mill"],
  abilityNotes: [
    "Unique. At Gold parity or below, cannot be countered. Shuffle a rival non-Gold and mill its cost from your own Castle.",
  ],
  abilityTextEs:
    "En respuesta a que un Aliado haga daño a un Mazo Castillo, puedes botar 3 cartas para que tu oponente bote tantas cartas de su Mazo Castillo como fuerza tenga ese Aliado.",
  flavorText:
    "Si has sido recto, hijo del destino, has de entrar a las tierras de los muertos y tu Ka ha de retornar al cosmos.",
  rules: {
    flags: ["Unique"],
    auras: [
      {
        side: "own",
        selfOnly: 1,
        condition: { kind: "gold-parity-or-behind" },
        protectionFlags: ["CannotBeCountered"],
      },
    ],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "opposing",
            area: "single",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
            lineage: "none",
          },
        },
        { kind: "mill-self", amount: 1, dynamicAmount: "target-cost" },
      ],
    },
  ],
  source: {
    recordId: 1794,
    torSlug: "juicio-a-los-muertos",
    catalogueName: "juicio a los muertos",
  },
} satisfies IMyloCardEntry;
