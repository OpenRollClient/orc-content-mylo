import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "197",
  name: {
    en: "Tune Smuggler of Thorncourt",
    es: "Contrabandista de melodías de Patio de Zarzas",
    de: "Melodienschmuggler von Dornhof",
    fr: "Contrebandier de mélodies de Cour-des-Ronces",
    zh: "荆棘庭的贩曲客",
    jp: "茨の庭の旋律の密売人",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. He slips a waltz past the gates in a cough.",
    es: "Los jueces multan a los zorzales cada amanecer. Esconde un vals en una tos para cruzar la puerta.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "每天清晨，法官都给画眉鸟开罚单。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "毎朝、裁判官はツグミに罰金を科す。咳にワルツを忍ばせて門をくぐる。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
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
  ],
  abilityFamilies: ["mill", "generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
