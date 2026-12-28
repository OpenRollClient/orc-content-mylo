import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Moss Bear of Waxbridge",
    es: "Oso de musgo de Puentecera",
    de: "Moosbär von Wachsbrück",
    fr: "Ours de mousse de Pont-de-Cire",
    zh: "蜡桥的苔熊",
    jp: "蜜蝋橋の苔の熊",
  },
  flavor: {
    en: "The bees mend the bridge each night. Its coat drinks the morning mist.",
    es: "Las abejas reparan el puente cada noche. Su pelaje bebe la bruma del alba.",
    de: "Nachts flicken die Bienen die Brücke. Sein Fell trinkt den Morgennebel.",
    fr: "Chaque nuit, les abeilles réparent le pont. Son pelage boit la brume du matin.",
    zh: "每晚，蜜蜂都会修补桥面。它的皮毛吸饱了晨雾。",
    jp: "夜ごと蜜蜂が橋を繕う。毛皮が朝霧を吸い込む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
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
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
