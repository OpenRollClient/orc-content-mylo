import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Hateshesput",
    es: "Hateshesput",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En su Fase de Vigilia, cualquier jugador puede pagar 2 Oros para barajar a Hateshesput, Mientras Hateshesput esté en juego, los Aliados en juego no pueden ser afectados por Habilidades.",
  flavorText:
    "El fuego del imperio quemará tu recuerdo, dama mía, nadie va a recordar tu rostro, serás completamente eliminada.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          fromZones: ["Defense", "Attack"],
        },
      ],
      activator: "any",
      condition: {
        kind: "during-vigil",
      },
      unlimitedUses: 1,
    },
  ],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        protectionFlags: [
          "ImmuneAbilities",
          "ImmuneWeapons",
          "ImmuneTotems",
          "ImmuneTalismans",
        ],
      },
    ],
  },
  source: {
    recordId: 1839,
    torSlug: "hateshesput",
    catalogueName: "hateshesput",
  },
} satisfies IMyloCardEntry;
