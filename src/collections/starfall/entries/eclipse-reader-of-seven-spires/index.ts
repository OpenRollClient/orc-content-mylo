import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "166",
  name: {
    en: "Eclipse Reader of Seven Spires",
    es: "Intérprete de eclipses de Siete Agujas",
    de: "Finsternisdeuterin von Siebenspitz",
    fr: "Devineresse des éclipses de Sept-Flèches",
    zh: "七尖塔的蚀象占师",
    jp: "七つの尖塔の蝕読み",
  },
  flavor: {
    en: "Only six shadows cross the plaza. She reads the future in the rim of light.",
    es: "Solo seis sombras cruzan la plaza. Lee el porvenir en el borde de luz.",
    de: "Nur sechs Schatten wandern über den Platz. Sie liest die Zukunft im Lichtsaum.",
    fr: "Six ombres seulement traversent la place. Elle lit l’avenir dans le liseré de lumière.",
    zh: "广场上只掠过六道影子。她从一圈微光中读出未来。",
    jp: "広場を横切る影は六つしかない。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
