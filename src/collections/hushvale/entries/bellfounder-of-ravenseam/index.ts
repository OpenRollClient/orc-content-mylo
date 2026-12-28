import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Bellfounder of Ravenseam",
    es: "Fundidora de campanas de Costura del Cuervo",
    de: "Glockengießerin von Rabensaum",
    fr: "Fondeuse campanaire de Fil-de-Corbeau",
    zh: "鸦羽坊的铸钟师",
    jp: "烏縫町の鐘鋳師",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. She knows a cracked bell by touch.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Reconoce una campana rajada al tacto.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Elle reconnaît une cloche fêlée au toucher.",
    zh: "裁缝把曲调缝进大衣的里子。她一摸就知道钟裂没裂。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。彼女は手触りだけで鐘のひびを見抜く。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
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
