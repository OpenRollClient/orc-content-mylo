import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "228",
  name: {
    en: "Twilight Sentry of Sixflues",
    es: "Centinela crepuscular de Seis Chimeneas",
    de: "Dämmerwache von Sechsschlot",
    fr: "Sentinelle du crépuscule de Six-Cheminées",
    zh: "六烟坊的暮色哨兵",
    jp: "六つ煙の黄昏の番兵",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. Her watch begins at the first violet shadow.",
    es: "Seis columnas de humo anuncian el toque de queda. Su guardia empieza con la primera sombra violeta.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Sa garde commence à la première ombre violette.",
    zh: "六道炊烟宣告宵禁。第一抹紫影出现，她便上岗。",
    jp: "六筋の煙が夜間外出禁止を告げる。最初の紫の影が差すと、彼女の当番が始まる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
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
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "modify-force",
    "mill",
    "generate-resource",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
