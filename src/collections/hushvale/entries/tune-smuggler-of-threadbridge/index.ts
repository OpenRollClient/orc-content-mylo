import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "213",
  name: {
    en: "Tune Smuggler of Threadbridge",
    es: "Contrabandista de melodías de Puente de Hilo",
    de: "Melodienschmuggler von Fadenbrück",
    fr: "Contrebandier de mélodies de Pont-de-Fil",
    zh: "一丝桥的贩曲客",
    jp: "糸橋の旋律の密売人",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. He slips a waltz past the gates in a cough.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Esconde un vals en una tos para cruzar la puerta.",
    de: "Über dem Nebelabgrund summen die Seile. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "绳索在万丈雾海上嗡鸣。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "深い霧の谷に吊り縄の唸りが響く。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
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
  abilityFamilies: ["damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
