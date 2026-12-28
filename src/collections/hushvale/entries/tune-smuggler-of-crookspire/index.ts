import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Tune Smuggler of Crookspire",
    es: "Contrabandista de melodías de Picotorcido",
    de: "Melodienschmuggler von Krummspitz",
    fr: "Contrebandier de mélodies de Pic-Courbe",
    zh: "曲峰塔的贩曲客",
    jp: "曲がり峰の旋律の密売人",
  },
  flavor: {
    en: "The tower leans in to listen. He slips a waltz past the gates in a cough.",
    es: "La torre se inclina para escuchar. Esconde un vals en una tos para cruzar la puerta.",
    de: "Der Turm neigt sich, um zu lauschen. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "La tour se penche pour écouter. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "高塔侧身倾听。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "塔は耳を澄ませて身を傾ける。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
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
