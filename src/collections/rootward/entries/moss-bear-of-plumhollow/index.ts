import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Moss Bear of Plumhollow",
    es: "Oso de musgo de Ciruelabaja",
    de: "Moosbär von Pflaumengrund",
    fr: "Ours de mousse de Valprune",
    zh: "梅谷的苔熊",
    jp: "梅の谷の苔の熊",
  },
  flavor: {
    en: "A single plum tree shades the market. Its coat drinks the morning mist.",
    es: "Un solo ciruelo da sombra al mercado. Su pelaje bebe la bruma del alba.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Sein Fell trinkt den Morgennebel.",
    fr: "Un seul prunier ombrage le marché. Son pelage boit la brume du matin.",
    zh: "一株梅树为整座集市遮阴。它的皮毛吸饱了晨雾。",
    jp: "一本の梅の木が市場をすっぽり覆う。毛皮が朝霧を吸い込む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
