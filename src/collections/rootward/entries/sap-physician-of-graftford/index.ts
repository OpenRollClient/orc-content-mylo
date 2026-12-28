import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Sap Physician of Graftford",
    es: "Médica de la savia de Vadoinjerto",
    de: "Baumsaftheilerin von Pfropffurt",
    fr: "Guérisseuse à la sève de Guégreffe",
    zh: "接枝渡的树液医师",
    jp: "接ぎ木の渡しの樹液の薬師",
  },
  flavor: {
    en: "Old roots still remember the riverbed. Her patients have skin or bark.",
    es: "Las raíces viejas aún recuerdan el cauce. Sus pacientes tienen piel o corteza.",
    de: "Alte Wurzeln kennen noch das Flussbett. Sie behandelt Haut und Rinde.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Elle soigne les peaux et les écorces.",
    zh: "老根还记得河床的模样。她既医肌肤，也医树皮。",
    jp: "古い根は今も川床を覚えている。人の肌も木の皮も彼女の手で癒える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 1,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
