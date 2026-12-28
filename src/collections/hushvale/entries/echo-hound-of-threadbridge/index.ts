import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "214",
  name: {
    en: "Echo Hound of Threadbridge",
    es: "Sabueso de ecos de Puente de Hilo",
    de: "Echohund von Fadenbrück",
    fr: "Limier des échos de Pont-de-Fil",
    zh: "一丝桥的追声犬",
    jp: "糸橋のこだま猟犬",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. One ear follows the singer, the other the song.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Una oreja sigue al cantante y la otra, al canto.",
    de: "Über dem Nebelabgrund summen die Seile. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "绳索在万丈雾海上嗡鸣。一只耳朵追歌者，另一只追歌声。",
    jp: "深い霧の谷に吊り縄の唸りが響く。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
    {
      trigger: "block",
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
  abilityFamilies: ["attack-or-block", "damage-or-reflection", "draw"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
