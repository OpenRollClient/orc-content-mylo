import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "227",
  name: {
    en: "Whisper Thief of Sixflues",
    es: "Ladrón de susurros de Seis Chimeneas",
    de: "Flüsterdieb von Sechsschlot",
    fr: "Voleur de murmures de Six-Cheminées",
    zh: "六烟坊的窃语贼",
    jp: "六つ煙の囁き泥棒",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. He keeps the best secrets under his tongue.",
    es: "Seis columnas de humo anuncian el toque de queda. Guarda los mejores secretos bajo la lengua.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Il garde les meilleurs secrets sous la langue.",
    zh: "六道炊烟宣告宵禁。他把最好的秘密藏在舌下。",
    jp: "六筋の煙が夜間外出禁止を告げる。とびきりの秘密は舌の下に隠してある。",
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
  cost: 1,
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
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: [
    "modify-force",
    "attack-or-block",
    "mill",
    "generate-resource",
  ],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
