import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Chain Rider of Kilnspire",
    es: "Jinete de cadenas de Torrefuego",
    de: "Kettenreiter von Ofenturm",
    fr: "Cavalier des chaînes de Tour-Fournaise",
    zh: "窑塔的链骑手",
    jp: "窯の塔の鎖乗り",
  },
  flavor: {
    en: "The bricks still glow at midnight. The safest seat swings between cars.",
    es: "Los ladrillos aún brillan a medianoche. El asiento más seguro cuelga entre vagones.",
    de: "Um Mitternacht glühen die Ziegel noch. Der sicherste Sitz schwingt zwischen den Wagen.",
    fr: "Les briques rougeoient encore à minuit. Le siège le plus sûr se balance entre les wagons.",
    zh: "午夜时砖块仍泛着红光。最安全的座位悬在车厢之间。",
    jp: "真夜中も煉瓦は赤く光る。一番安全な席は車両の間で揺れる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
      ],
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
