import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Moss Bear of Thistlegate",
    es: "Oso de musgo de Portacardos",
    de: "Moosbär von Disteltor",
    fr: "Ours de mousse de Porte-Chardon",
    zh: "蓟门的苔熊",
    jp: "薊の門の苔の熊",
  },
  flavor: {
    en: "At dusk the gates fold like petals. Its coat drinks the morning mist.",
    es: "Al anochecer, las puertas se pliegan como pétalos. Su pelaje bebe la bruma del alba.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Sein Fell trinkt den Morgennebel.",
    fr: "Au crépuscule, les portes se replient comme des pétales. Son pelage boit la brume du matin.",
    zh: "暮色中，城门像花瓣一样合拢。它的皮毛吸饱了晨雾。",
    jp: "日暮れには門が花びらのように閉じる。毛皮が朝霧を吸い込む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
