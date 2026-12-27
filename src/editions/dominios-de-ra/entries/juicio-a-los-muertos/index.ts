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
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que un Aliado haga daño a un Mazo Castillo, puedes botar 3 cartas para que tu oponente bote tantas cartas de su Mazo Castillo como fuerza tenga ese Aliado.",
  flavorText:
    "Si has sido recto, hijo del destino, has de entrar a las tierras de los muertos y tu Ka ha de retornar al cosmos.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
          dynamicAmount: "target-force",
          binding: "pending-card",
        },
      ],
      responseTriggers: ["ally-castle-damage"],
      triggerFilter: {
        kindFlags: ["Ally"],
        side: "any",
      },
      activationCosts: [
        {
          kind: "mill-self",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1794,
    torSlug: "juicio-a-los-muertos",
    catalogueName: "juicio a los muertos",
  },
} satisfies IMyloCardEntry;
