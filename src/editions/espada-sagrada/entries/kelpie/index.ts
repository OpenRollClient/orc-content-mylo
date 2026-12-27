import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Kelpie",
    es: "Kelpie",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [
    "On entry, give one of your Dragons 2 permanent Force and make it unblockable through turn end.",
  ],
  abilityTextEs:
    "Cuando Kelpie entra en juego, uno de tus Dragones gana + 2 a la fuerza permanente y durante este turno se considera imbloqueable.",
  flavorText:
    "Cien Demonios lo crearon, cien Dioses lo han alimentado, pero no ha nacido quien pueda montarlo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "dragon",
            flags: [],
          },
          duration: "permanent",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "dragon",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
    },
  ],
  source: {
    recordId: 1387,
    torSlug: "kelpie",
    catalogueName: "kelpie",
    unityArtworkId: 511,
  },
} satisfies IMyloCardEntry;
