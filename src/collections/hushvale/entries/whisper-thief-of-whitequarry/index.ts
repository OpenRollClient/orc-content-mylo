import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "179",
  name: {
    en: "Whisper Thief of Whitequarry",
    es: "Ladrón de susurros de Canterablanca",
    de: "Flüsterdieb von Weißbruch",
    fr: "Voleur de murmures de Taille-Blanche",
    zh: "白石场的窃语贼",
    jp: "白石切場の囁き泥棒",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. He keeps the best secrets under his tongue.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Guarda los mejores secretos bajo la lengua.",
    de: "Im Stein steht noch das erste Musikverbot. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Il garde les meilleurs secrets sous la langue.",
    zh: "第一道禁乐令还刻在石上。他把最好的秘密藏在舌下。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。とびきりの秘密は舌の下に隠してある。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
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
