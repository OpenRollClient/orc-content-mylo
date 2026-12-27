import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Bean Sidhe",
    es: "Bean Sidhe",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Bean Sidhe sea bloqueado, tu oponente bota 2 cartas.",
  flavorText:
    "Mensajera de la muerte, un elfo corrompido puede destrozar todo lo que toca.",
  behavior: [
    {
      trigger: "was-blocked",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 8880,
    torSlug: "bean_sidhe",
    catalogueName: "bean sidhe",
  },
} satisfies IMyloCardEntry;
