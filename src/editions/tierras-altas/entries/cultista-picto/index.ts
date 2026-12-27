import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "333",
  name: {
    en: "Cultista Picto",
    es: "Cultista Picto",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes destruir a Cultista Picto para que uno de tus Aliados de raza Sombra gane 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Estos chamanes adoraban a sus Dioses con sacrificios animales, y tatuaban sus marcas a los grandes guerreros.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "shadow",
            flags: ["ExcludeSelf"],
          },
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9190,
    torSlug: "cultista_picto",
    catalogueName: "cultista picto",
  },
} satisfies IMyloCardEntry;
