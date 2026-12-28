import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "153",
  name: {
    en: "Night Heron of Dawnscar",
    es: "Garza nocturna de Cicatriz del Alba",
    de: "Nachtreiher von Morgennarbe",
    fr: "Héron nocturne de Cicatrice du Jour",
    zh: "晓痕谷的夜鹭",
    jp: "暁の傷跡の夜鷺",
  },
  flavor: {
    en: "The crater still glows before sunrise. It fishes for stars in still pools.",
    es: "El cráter aún brilla antes del amanecer. Pesca estrellas en aguas quietas.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Er fischt in stillen Teichen nach Sternen.",
    fr: "Le cratère luit encore avant l’aube. Il pêche des étoiles dans les eaux calmes.",
    zh: "日出前，陨坑仍泛着微光。它在静水中捞取星辰。",
    jp: "日の出前には今も隕石孔が光る。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "attack-or-block",
    "mill",
    "generate-resource",
    "draw",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
