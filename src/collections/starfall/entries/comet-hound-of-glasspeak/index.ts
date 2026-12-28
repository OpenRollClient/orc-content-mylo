import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Comet Hound of Glasspeak",
    es: "Sabueso de cometas de Picocristal",
    de: "Kometenhund von Glasgipfel",
    fr: "Limier des comètes de Pic-de-Verre",
    zh: "琉璃峰的追彗犬",
    jp: "硝子峰の彗星猟犬",
  },
  flavor: {
    en: "The summit was once a lens. Its nose follows a trail of iron.",
    es: "La cima fue una lente. Su olfato sigue un rastro de hierro.",
    de: "Der Gipfel war einst eine Linse. Seine Nase folgt einer Spur von Eisen.",
    fr: "Le sommet était jadis une lentille. Son flair le guide sur une piste de fer.",
    zh: "山巅曾是一枚透镜。它循着铁腥味一路追踪。",
    jp: "山頂はかつて一枚のレンズだった。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
