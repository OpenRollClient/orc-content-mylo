import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Tamis",
    es: "Tamis",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 1,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Tamis es declarado atacante, gana 2 a la fuerza. Si hace daño al Mazo Castillo oponente, tú recibes el mismo daño.",
  flavorText:
    "La gran guerrera y esposa de Djoser. Su poder aniquilará a hombres y bestias por igual. No habrán oscuros brazos que la detengan.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
          dynamicAmount: "castle-damage-dealt",
        },
      ],
    },
  ],
  source: {
    recordId: 1835,
    torSlug: "tamis",
    catalogueName: "tamis",
  },
} satisfies IMyloCardEntry;
