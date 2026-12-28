import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Tune Smuggler of Bronzefalls",
    es: "Contrabandista de melodías de Salto de Bronce",
    de: "Melodienschmuggler von Bronzefall",
    fr: "Contrebandier de mélodies de Saut de Bronze",
    zh: "鸣铜瀑的贩曲客",
    jp: "鳴金滝の旋律の密売人",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. He slips a waltz past the gates in a cough.",
    es: "La cascada disimula cien canciones. Esconde un vals en una tos para cruzar la puerta.",
    de: "Der Wasserfall übertönt hundert Lieder. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "La cascade couvre cent chansons. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "瀑声掩住百首歌。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "滝音が百の歌をかき消す。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
