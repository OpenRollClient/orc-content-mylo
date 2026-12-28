import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Iron Lullaby of Kilnspire",
    es: "Arrullo de hierro de Torrefuego",
    de: "Eisernes Wiegenlied von Ofenturm",
    fr: "Berceuse de fer de Tour-Fournaise",
    zh: "窑塔的铁之摇篮曲",
    jp: "窯の塔の鉄の子守歌",
  },
  flavor: {
    en: "The bricks still glow at midnight. Even the rivets fall silent.",
    es: "Los ladrillos aún brillan a medianoche. Hasta los remaches callan.",
    de: "Um Mitternacht glühen die Ziegel noch. Selbst die Nieten verstummen.",
    fr: "Les briques rougeoient encore à minuit. Même les rivets se taisent.",
    zh: "午夜时砖块仍泛着红光。连铆钉也安静下来。",
    jp: "真夜中も煉瓦は赤く光る。リベットさえも静まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
