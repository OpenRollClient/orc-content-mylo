import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Broken Astrolabe of Cinderwatch",
    es: "Astrolabio roto de Vigía Gris",
    de: "Zerbrochenes Astrolabium von Aschenwacht",
    fr: "Astrolabe brisé de Guet-de-Cendre",
    zh: "烬望台的破碎星盘",
    jp: "灰の見張り台の壊れた星盤",
  },
  flavor: {
    en: "Ash fills the old telescope. One ring still turns by itself.",
    es: "La ceniza llena el viejo telescopio. Un anillo todavía gira solo.",
    de: "Das alte Fernrohr ist voller Asche. Ein Ring dreht sich noch von selbst.",
    fr: "Le vieux télescope est plein de cendres. Un anneau tourne encore tout seul.",
    zh: "旧望远镜里积满了灰烬。仍有一圈铜环自行转动。",
    jp: "古い望遠鏡には灰が詰まっている。一つの環だけが今もひとりでに回る。",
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
  cost: 3,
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
      goldCost: 2,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
