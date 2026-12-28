import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Whisper Thief of Velvetstairs",
    es: "Ladrón de susurros de Gradas de Terciopelo",
    de: "Flüsterdieb von Samtstiege",
    fr: "Voleur de murmures de Marches de Velours",
    zh: "绒阶巷的窃语贼",
    jp: "ビロード坂の囁き泥棒",
  },
  flavor: {
    en: "Even the steps wear slippers here. He keeps the best secrets under his tongue.",
    es: "Aquí hasta los peldaños llevan pantuflas. Guarda los mejores secretos bajo la lengua.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Ici, même les marches portent des chaussons. Il garde les meilleurs secrets sous la langue.",
    zh: "这里连台阶都穿着软底鞋。他把最好的秘密藏在舌下。",
    jp: "ここでは石段まで上履きを履く。とびきりの秘密は舌の下に隠してある。",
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
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
