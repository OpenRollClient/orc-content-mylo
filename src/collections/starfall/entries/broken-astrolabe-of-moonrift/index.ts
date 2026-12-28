import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Broken Astrolabe of Moonrift",
    es: "Astrolabio roto de Grietaluna",
    de: "Zerbrochenes Astrolabium von Mondspalt",
    fr: "Astrolabe brisé de Faille-Lune",
    zh: "月隙峡的破碎星盘",
    jp: "月裂きの峡谷の壊れた星盤",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. One ring still turns by itself.",
    es: "Media cúpula cuelga sobre el barranco. Un anillo todavía gira solo.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Ein Ring dreht sich noch von selbst.",
    fr: "Une demi-coupole surplombe le ravin. Un anneau tourne encore tout seul.",
    zh: "半座穹顶悬在深谷上方。仍有一圈铜环自行转动。",
    jp: "谷の上に半壊した丸屋根が張り出す。一つの環だけが今もひとりでに回る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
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
  abilityFamilies: ["generate-resource", "mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
