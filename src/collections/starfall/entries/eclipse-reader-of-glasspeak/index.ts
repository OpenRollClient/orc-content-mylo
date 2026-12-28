import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Eclipse Reader of Glasspeak",
    es: "Intérprete de eclipses de Picocristal",
    de: "Finsternisdeuterin von Glasgipfel",
    fr: "Devineresse des éclipses de Pic-de-Verre",
    zh: "琉璃峰的蚀象占师",
    jp: "硝子峰の蝕読み",
  },
  flavor: {
    en: "The summit was once a lens. She reads the future in the rim of light.",
    es: "La cima fue una lente. Lee el porvenir en el borde de luz.",
    de: "Der Gipfel war einst eine Linse. Sie liest die Zukunft im Lichtsaum.",
    fr: "Le sommet était jadis une lentille. Elle lit l’avenir dans le liseré de lumière.",
    zh: "山巅曾是一枚透镜。她从一圈微光中读出未来。",
    jp: "山頂はかつて一枚のレンズだった。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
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
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
