import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "137",
  name: {
    en: "Night Heron of Ghostcomb",
    es: "Garza nocturna de Cresta Fantasma",
    de: "Nachtreiher von Geisterkamm",
    fr: "Héron nocturne de Crête Fantôme",
    zh: "幽灵岭的夜鹭",
    jp: "幻の尾根の夜鷺",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. It fishes for stars in still pools.",
    es: "El viento silba entre torres vacías. Pesca estrellas en aguas quietas.",
    de: "Der Wind pfeift durch leere Türme. Er fischt in stillen Teichen nach Sternen.",
    fr: "Le vent siffle entre les tours désertes. Il pêche des étoiles dans les eaux calmes.",
    zh: "风穿过一排空塔，发出长啸。它在静水中捞取星辰。",
    jp: "無人の塔の間で風がうなる。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
