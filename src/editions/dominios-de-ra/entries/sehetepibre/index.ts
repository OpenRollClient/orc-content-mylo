import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "162",
  name: {
    en: "Sehetepibre",
    es: "Sehetepibre",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Sehetepibre es declarado atacante, no puedes declarar otros Aliados atacantes. En respuesta a la Asignación de Daño, puedes destruir a Sehetepibre para que tu oponente bote tantas cartas de su Mazo Castillo como fuerza tenga este Aliado.",
  flavorText:
    "Un monarca debe ser solitario, duro, no entregarse a los placeres, a las indulgencias de sus sacerdotes o de sus visires. El acero debe ser parte de tu alma, o tarde o temprano caerá sobre ti.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
          dynamicAmount: "self-force",
        },
      ],
      responseTriggers: ["damage-assignment"],
      triggerFilter: {
        side: "own",
      },
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "source-attacking",
      },
    },
  ],
  rules: {
    combatFlags: ["OnlyDeclaredAttacker"],
  },
  source: {
    recordId: 1910,
    torSlug: "sehetepibre",
    catalogueName: "sehetepibre",
  },
} satisfies IMyloCardEntry;
