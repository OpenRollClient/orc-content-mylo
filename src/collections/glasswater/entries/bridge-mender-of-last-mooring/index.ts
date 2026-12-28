import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "170",
  name: {
    en: "Bridge Mender of Last Mooring",
    es: "Reparador de puentes de Puerto Postrero",
    de: "Brückenbauer von Endhafen",
    fr: "Raccommodeur de ponts de Dernière Amarre",
    zh: "终泊港的修桥匠",
    jp: "果ての船着場の橋直し",
  },
  flavor: {
    en: "Every rope bears a family knot. Even a single plank can reunite families.",
    es: "Cada cabo lleva el nudo de una familia. Basta un tablón para reunir a una familia.",
    de: "Jedes Tau trägt den Knoten einer Familie. Ein Brett kann Familien wieder vereinen.",
    fr: "Chaque corde porte le nœud d’une famille. Une planche suffit parfois à réunir une famille.",
    zh: "每根缆绳都系着一家的绳结。一块木板也能让家人团聚。",
    jp: "係留索の結び方は家ごとに違う。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 4,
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
  ],
  abilityFamilies: ["draw", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "hero",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
