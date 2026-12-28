import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Ash Mirage of Kilnspire",
    es: "Espejismo de ceniza de Torrefuego",
    de: "Aschenbild von Ofenturm",
    fr: "Mirage de cendre de Tour-Fournaise",
    zh: "窑塔的灰烬幻术",
    jp: "窯の塔の灰の蜃気楼",
  },
  flavor: {
    en: "The bricks still glow at midnight. Two trains share a single shadow.",
    es: "Los ladrillos aún brillan a medianoche. Dos trenes comparten una sombra.",
    de: "Um Mitternacht glühen die Ziegel noch. Zwei Züge teilen sich einen Schatten.",
    fr: "Les briques rougeoient encore à minuit. Deux trains partagent une seule ombre.",
    zh: "午夜时砖块仍泛着红光。两列火车共用一道影子。",
    jp: "真夜中も煉瓦は赤く光る。二本の列車に影は一つ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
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
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
