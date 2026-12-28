import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "236",
  name: {
    en: "Stolen Refrain of Sixflues",
    es: "Estribillo robado de Seis Chimeneas",
    de: "Gestohlener Kehrreim von Sechsschlot",
    fr: "Refrain volé de Six-Cheminées",
    zh: "六烟坊的失窃副歌",
    jp: "六つ煙の盗まれた旋律",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. A stranger’s lips know the missing verse.",
    es: "Seis columnas de humo anuncian el toque de queda. Unos labios ajenos conocen el verso perdido.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Des lèvres inconnues connaissent le vers perdu.",
    zh: "六道炊烟宣告宵禁。陌生人的双唇记得那句失落的歌词。",
    jp: "六筋の煙が夜間外出禁止を告げる。見知らぬ人の唇が、消えた一節を覚えている。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "mill-opponent",
          amount: 6,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
