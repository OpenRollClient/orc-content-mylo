import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "226",
  name: {
    en: "Bellfounder of Sixflues",
    es: "Fundidora de campanas de Seis Chimeneas",
    de: "Glockengießerin von Sechsschlot",
    fr: "Fondeuse campanaire de Six-Cheminées",
    zh: "六烟坊的铸钟师",
    jp: "六つ煙の鐘鋳師",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. She knows a cracked bell by touch.",
    es: "Seis columnas de humo anuncian el toque de queda. Reconoce una campana rajada al tacto.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Elle reconnaît une cloche fêlée au toucher.",
    zh: "六道炊烟宣告宵禁。她一摸就知道钟裂没裂。",
    jp: "六筋の煙が夜間外出禁止を告げる。彼女は手触りだけで鐘のひびを見抜く。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
