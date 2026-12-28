import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "Night Courier of Firemouth",
    es: "Mensajera nocturna de Bocafuego",
    de: "Nachtkurierin von Feuerschlund",
    fr: "Messagère de nuit de Gueule-de-Feu",
    zh: "火喉口的夜行信使",
    jp: "火吹き口の夜の急使",
  },
  flavor: {
    en: "The mountain breathes through iron grates. The seal must reach dawn intact.",
    es: "La montaña respira por rejillas de hierro. El sello debe llegar intacto al alba.",
    de: "Der Berg atmet durch Eisengitter. Das Siegel muss bis zum Morgen halten.",
    fr: "La montagne respire à travers des grilles de fer. Le sceau doit rester intact jusqu’à l’aube.",
    zh: "山峦透过铁栅呼吸。封蜡得完好地撑到天亮。",
    jp: "山が鉄格子越しに息をする。夜明けまで封蝋を守り抜く。",
  },
  source: {
    collection: "emberline",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
