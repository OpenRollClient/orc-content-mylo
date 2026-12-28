import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Tune Smuggler of Lastlight",
    es: "Contrabandista de melodías de Luz Postrera",
    de: "Melodienschmuggler von Spätlicht",
    fr: "Contrebandier de mélodies de Clairsoir",
    zh: "余照台的贩曲客",
    jp: "残照台の旋律の密売人",
  },
  flavor: {
    en: "The last sun lingers on a single roof. He slips a waltz past the gates in a cough.",
    es: "El último rayo se demora en un solo tejado. Esconde un vals en una tos para cruzar la puerta.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "夕阳只留恋一处屋顶。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "夕日は一軒の屋根にだけ残る。咳にワルツを忍ばせて門をくぐる。",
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
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
