import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Lens Grinder of Cinderwatch",
    es: "Pulidora de lentes de Vigía Gris",
    de: "Linsenschleiferin von Aschenwacht",
    fr: "Polisseuse de lentilles de Guet-de-Cendre",
    zh: "烬望台的磨镜师",
    jp: "灰の見張り台のレンズ磨き職人",
  },
  flavor: {
    en: "Ash fills the old telescope. She polishes glass with powdered stardust.",
    es: "La ceniza llena el viejo telescopio. Pule el vidrio con polvo de estrellas.",
    de: "Das alte Fernrohr ist voller Asche. Sie poliert Glas mit Sternenstaub.",
    fr: "Le vieux télescope est plein de cendres. Elle polit le verre à la poussière d’étoiles.",
    zh: "旧望远镜里积满了灰烬。她用星尘打磨玻璃。",
    jp: "古い望遠鏡には灰が詰まっている。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
