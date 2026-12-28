import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "181",
  name: {
    en: "Tune Smuggler of Whitequarry",
    es: "Contrabandista de melodías de Canterablanca",
    de: "Melodienschmuggler von Weißbruch",
    fr: "Contrebandier de mélodies de Taille-Blanche",
    zh: "白石场的贩曲客",
    jp: "白石切場の旋律の密売人",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. He slips a waltz past the gates in a cough.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Esconde un vals en una tos para cruzar la puerta.",
    de: "Im Stein steht noch das erste Musikverbot. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "第一道禁乐令还刻在石上。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: [],
  force: 3,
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
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
