import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "131",
  name: {
    en: "Whisper Thief of Coppermouth",
    es: "Ladrón de susurros de Bocacobre",
    de: "Flüsterdieb von Kupferschlund",
    fr: "Voleur de murmures de Gueule-de-Cuivre",
    zh: "赤铜窟的窃语贼",
    jp: "赤銅洞の囁き泥棒",
  },
  flavor: {
    en: "Miners tap their news through the rock. He keeps the best secrets under his tongue.",
    es: "Los mineros se pasan noticias a golpes en la roca. Guarda los mejores secretos bajo la lengua.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Il garde les meilleurs secrets sous la langue.",
    zh: "矿工敲着岩壁传消息。他把最好的秘密藏在舌下。",
    jp: "鉱夫は岩を叩いて便りを送る。とびきりの秘密は舌の下に隠してある。",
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
          restrictedKindFlags: ["Ally"],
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
