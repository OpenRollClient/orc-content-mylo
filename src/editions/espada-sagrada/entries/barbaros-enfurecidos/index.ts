import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Enraged Barbarians",
    es: "Bárbaros Enfurecidos",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "If you control no other Dragon Ally, destroy these Barbarians at turn end.",
  ],
  abilityTextEs:
    "Si no tienes otro Aliado Dragón en juego, destruye a los Bárbaros Enfurecidos al final de este turno.",
  flavorText:
    "Han sido tratados como animales, pero en su alma llevan el fuego de la victoria, los señores del caos intentan mandar en las tierras altas, donde luchan contra los clanes, aliados de Arturo.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
        },
      ],
      condition: {
        kind: "min-own-lineage-in-play",
        count: 2,
        lineage: "dragon",
        negated: 1,
      },
    },
  ],
  source: {
    recordId: 1441,
    torSlug: "barbaros-enfurecidos",
    catalogueName: "barbaros enfurecidos",
    unityArtworkId: 565,
  },
} satisfies IMyloCardEntry;
