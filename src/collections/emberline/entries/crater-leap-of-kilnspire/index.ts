import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Crater Leap of Kilnspire",
    es: "Salto del cráter de Torrefuego",
    de: "Kratersprung von Ofenturm",
    fr: "Saut du cratère de Tour-Fournaise",
    zh: "窑塔的越火口术",
    jp: "窯の塔の火口越え",
  },
  flavor: {
    en: "The bricks still glow at midnight. For one heartbeat, the wheels fly.",
    es: "Los ladrillos aún brillan a medianoche. Por un instante, las ruedas vuelan.",
    de: "Um Mitternacht glühen die Ziegel noch. Einen Herzschlag lang fliegen die Räder.",
    fr: "Les briques rougeoient encore à minuit. Le temps d’un battement, les roues volent.",
    zh: "午夜时砖块仍泛着红光。一瞬间，车轮腾空而起。",
    jp: "真夜中も煉瓦は赤く光る。心臓が一度打つ間、車輪は空を飛ぶ。",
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
  cost: 1,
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
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
