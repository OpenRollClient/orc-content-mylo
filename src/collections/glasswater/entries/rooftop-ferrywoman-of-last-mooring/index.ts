import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "163",
  name: {
    en: "Rooftop Ferrywoman of Last Mooring",
    es: "Barquera de los tejados de Puerto Postrero",
    de: "Dachfährfrau von Endhafen",
    fr: "Passeuse des toits de Dernière Amarre",
    zh: "终泊港的屋脊渡娘",
    jp: "果ての船着場の屋根伝いの渡し守",
  },
  flavor: {
    en: "Every rope bears a family knot. Chimneys serve as mooring posts.",
    es: "Cada cabo lleva el nudo de una familia. Las chimeneas sirven de amarras.",
    de: "Jedes Tau trägt den Knoten einer Familie. Schornsteine dienen als Poller.",
    fr: "Chaque corde porte le nœud d’une famille. Les cheminées servent de bornes d’amarrage.",
    zh: "每根缆绳都系着一家的绳结。烟囱成了系船桩。",
    jp: "係留索の結び方は家ごとに違う。煙突に舟をつなぐ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "destroyed",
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
  abilityFamilies: ["modify-force", "attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
