import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "215",
  name: {
    en: "Silent Chorister of Threadbridge",
    es: "Corista silente de Puente de Hilo",
    de: "Stumme Chorsängerin von Fadenbrück",
    fr: "Choriste muette de Pont-de-Fil",
    zh: "一丝桥的无声歌者",
    jp: "糸橋の無言の聖歌隊員",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. She sings with ten ink-stained fingers.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Canta con diez dedos manchados de tinta.",
    de: "Über dem Nebelabgrund summen die Seile. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Elle chante avec dix doigts tachés d’encre.",
    zh: "绳索在万丈雾海上嗡鸣。她用沾满墨迹的十指歌唱。",
    jp: "深い霧の谷に吊り縄の唸りが響く。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: [
    "modify-force",
    "attack-or-block",
    "mill",
    "generate-resource",
  ],
  abilityNotes: [],
  rules: {
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
