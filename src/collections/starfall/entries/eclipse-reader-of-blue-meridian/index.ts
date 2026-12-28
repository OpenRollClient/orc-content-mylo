import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Eclipse Reader of Blue Meridian",
    es: "Intérprete de eclipses de Meridiano Azul",
    de: "Finsternisdeuterin von Blaumeridian",
    fr: "Devineresse des éclipses de Méridien Bleu",
    zh: "蓝子午线的蚀象占师",
    jp: "青の子午線の蝕読み",
  },
  flavor: {
    en: "A cobalt line divides the ruins. She reads the future in the rim of light.",
    es: "Una línea de cobalto divide las ruinas. Lee el porvenir en el borde de luz.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Sie liest die Zukunft im Lichtsaum.",
    fr: "Un trait bleu cobalt divise les ruines. Elle lit l’avenir dans le liseré de lumière.",
    zh: "一道钴蓝色的线横贯废墟。她从一圈微光中读出未来。",
    jp: "瑠璃色の線が廃墟を二分する。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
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
