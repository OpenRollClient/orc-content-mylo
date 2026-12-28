import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Night Heron of Nightwell",
    es: "Garza nocturna de Pozonoche",
    de: "Nachtreiher von Nachtbrunn",
    fr: "Héron nocturne de Puits-de-Nuit",
    zh: "夜井的夜鹭",
    jp: "夜の井戸の夜鷺",
  },
  flavor: {
    en: "Stars shine in the well at noon. It fishes for stars in still pools.",
    es: "Las estrellas brillan en el pozo a mediodía. Pesca estrellas en aguas quietas.",
    de: "Mittags leuchten Sterne im Brunnen. Er fischt in stillen Teichen nach Sternen.",
    fr: "À midi, des étoiles brillent dans le puits. Il pêche des étoiles dans les eaux calmes.",
    zh: "正午，井中仍有星光。它在静水中捞取星辰。",
    jp: "真昼でも井戸の中に星が光る。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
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
  abilityFamilies: ["draw", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
