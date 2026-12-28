import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Broken Astrolabe of Glasspeak",
    es: "Astrolabio roto de Picocristal",
    de: "Zerbrochenes Astrolabium von Glasgipfel",
    fr: "Astrolabe brisé de Pic-de-Verre",
    zh: "琉璃峰的破碎星盘",
    jp: "硝子峰の壊れた星盤",
  },
  flavor: {
    en: "The summit was once a lens. One ring still turns by itself.",
    es: "La cima fue una lente. Un anillo todavía gira solo.",
    de: "Der Gipfel war einst eine Linse. Ein Ring dreht sich noch von selbst.",
    fr: "Le sommet était jadis une lentille. Un anneau tourne encore tout seul.",
    zh: "山巅曾是一枚透镜。仍有一圈铜环自行转动。",
    jp: "山頂はかつて一枚のレンズだった。一つの環だけが今もひとりでに回る。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
