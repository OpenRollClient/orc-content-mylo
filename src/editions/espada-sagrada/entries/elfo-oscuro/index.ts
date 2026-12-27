import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Dark Elf",
    es: "Elfo Oscuro",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["draw"],
  abilityNotes: ["On entry, draw 1."],
  abilityTextEs: "Cuando Elfo Oscuro entra en juego, roba 1 carta.",
  flavorText:
    "Junto al río Bossus seres alérgicos a la luz han creado una civilización hermosa y adelantada; pero pocos humanos han sido dignos de verla.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 1383,
    torSlug: "elfo-oscuro",
    catalogueName: "elfo oscuro",
    unityArtworkId: 507,
  },
} satisfies IMyloCardEntry;
