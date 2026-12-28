import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Lens Grinder of Glasspeak",
    es: "Pulidora de lentes de Picocristal",
    de: "Linsenschleiferin von Glasgipfel",
    fr: "Polisseuse de lentilles de Pic-de-Verre",
    zh: "琉璃峰的磨镜师",
    jp: "硝子峰のレンズ磨き職人",
  },
  flavor: {
    en: "The summit was once a lens. She polishes glass with powdered stardust.",
    es: "La cima fue una lente. Pule el vidrio con polvo de estrellas.",
    de: "Der Gipfel war einst eine Linse. Sie poliert Glas mit Sternenstaub.",
    fr: "Le sommet était jadis une lentille. Elle polit le verre à la poussière d’étoiles.",
    zh: "山巅曾是一枚透镜。她用星尘打磨玻璃。",
    jp: "山頂はかつて一枚のレンズだった。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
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
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
