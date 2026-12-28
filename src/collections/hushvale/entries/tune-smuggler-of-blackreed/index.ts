import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Tune Smuggler of Blackreed",
    es: "Contrabandista de melodías de Junconegro",
    de: "Melodienschmuggler von Schwarzried",
    fr: "Contrebandier de mélodies de Roseau-Noir",
    zh: "墨苇滩的贩曲客",
    jp: "黒葦原の旋律の密売人",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. He slips a waltz past the gates in a cough.",
    es: "El viento aún toca las flautas prohibidas. Esconde un vals en una tos para cruzar la puerta.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Le vent joue encore des flûtes interdites. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "风还在吹那些被禁的笛子。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "風は今も禁じられた笛を吹く。咳にワルツを忍ばせて門をくぐる。",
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
