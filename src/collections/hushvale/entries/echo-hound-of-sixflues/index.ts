import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "230",
  name: {
    en: "Echo Hound of Sixflues",
    es: "Sabueso de ecos de Seis Chimeneas",
    de: "Echohund von Sechsschlot",
    fr: "Limier des échos de Six-Cheminées",
    zh: "六烟坊的追声犬",
    jp: "六つ煙のこだま猟犬",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. One ear follows the singer, the other the song.",
    es: "Seis columnas de humo anuncian el toque de queda. Una oreja sigue al cantante y la otra, al canto.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "六道炊烟宣告宵禁。一只耳朵追歌者，另一只追歌声。",
    jp: "六筋の煙が夜間外出禁止を告げる。片耳は歌い手を、もう片耳は歌を追う。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
