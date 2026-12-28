import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "229",
  name: {
    en: "Tune Smuggler of Sixflues",
    es: "Contrabandista de melodías de Seis Chimeneas",
    de: "Melodienschmuggler von Sechsschlot",
    fr: "Contrebandier de mélodies de Six-Cheminées",
    zh: "六烟坊的贩曲客",
    jp: "六つ煙の旋律の密売人",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. He slips a waltz past the gates in a cough.",
    es: "Seis columnas de humo anuncian el toque de queda. Esconde un vals en una tos para cruzar la puerta.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "六道炊烟宣告宵禁。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "六筋の煙が夜間外出禁止を告げる。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: [],
  force: 2,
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
          amount: 1,
          fromZones: "castle",
        },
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
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
