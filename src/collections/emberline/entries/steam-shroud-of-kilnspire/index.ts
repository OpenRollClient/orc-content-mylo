import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Steam Shroud of Kilnspire",
    es: "Manto de vapor de Torrefuego",
    de: "Dampfmantel von Ofenturm",
    fr: "Chape de vapeur de Tour-Fournaise",
    zh: "窑塔的蒸汽帷幕",
    jp: "窯の塔の蒸気の帳",
  },
  flavor: {
    en: "The bricks still glow at midnight. White clouds swallow the lanterns.",
    es: "Los ladrillos aún brillan a medianoche. Nubes blancas devoran los faroles.",
    de: "Um Mitternacht glühen die Ziegel noch. Weiße Wolken verschlucken die Laternen.",
    fr: "Les briques rougeoient encore à minuit. Des nuages blancs avalent les lanternes.",
    zh: "午夜时砖块仍泛着红光。白云吞没了灯火。",
    jp: "真夜中も煉瓦は赤く光る。白い雲が灯をのみ込む。",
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
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
