import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "Night Heron of Moonrift",
    es: "Garza nocturna de Grietaluna",
    de: "Nachtreiher von Mondspalt",
    fr: "Héron nocturne de Faille-Lune",
    zh: "月隙峡的夜鹭",
    jp: "月裂きの峡谷の夜鷺",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. It fishes for stars in still pools.",
    es: "Media cúpula cuelga sobre el barranco. Pesca estrellas en aguas quietas.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Er fischt in stillen Teichen nach Sternen.",
    fr: "Une demi-coupole surplombe le ravin. Il pêche des étoiles dans les eaux calmes.",
    zh: "半座穹顶悬在深谷上方。它在静水中捞取星辰。",
    jp: "谷の上に半壊した丸屋根が張り出す。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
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
