import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "133",
  name: {
    en: "Tune Smuggler of Coppermouth",
    es: "Contrabandista de melodías de Bocacobre",
    de: "Melodienschmuggler von Kupferschlund",
    fr: "Contrebandier de mélodies de Gueule-de-Cuivre",
    zh: "赤铜窟的贩曲客",
    jp: "赤銅洞の旋律の密売人",
  },
  flavor: {
    en: "Miners tap their news through the rock. He slips a waltz past the gates in a cough.",
    es: "Los mineros se pasan noticias a golpes en la roca. Esconde un vals en una tos para cruzar la puerta.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "矿工敲着岩壁传消息。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "鉱夫は岩を叩いて便りを送る。咳にワルツを忍ばせて門をくぐる。",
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
  cost: 2,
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
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
