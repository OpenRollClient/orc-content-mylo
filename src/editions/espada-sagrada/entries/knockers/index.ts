import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "128",
  name: {
    en: "Knockers",
    es: "Knockers",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force"],
  abilityNotes: ["Through turn end, give an Ally carrying a Weapon 2 Force."],
  abilityTextEs:
    "Un Aliado que porte un arma, gana + 2 a la fuerza hasta el final del turno.",
  flavorText:
    "Una raza de constructores que regala sus dones a quienes realmente se han ganado su favor.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["RequiresWeapon"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1404,
    torSlug: "knockers",
    catalogueName: "knockers",
    unityArtworkId: 528,
  },
} satisfies IMyloCardEntry;
