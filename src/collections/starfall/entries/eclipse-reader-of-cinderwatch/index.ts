import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Eclipse Reader of Cinderwatch",
    es: "Intérprete de eclipses de Vigía Gris",
    de: "Finsternisdeuterin von Aschenwacht",
    fr: "Devineresse des éclipses de Guet-de-Cendre",
    zh: "烬望台的蚀象占师",
    jp: "灰の見張り台の蝕読み",
  },
  flavor: {
    en: "Ash fills the old telescope. She reads the future in the rim of light.",
    es: "La ceniza llena el viejo telescopio. Lee el porvenir en el borde de luz.",
    de: "Das alte Fernrohr ist voller Asche. Sie liest die Zukunft im Lichtsaum.",
    fr: "Le vieux télescope est plein de cendres. Elle lit l’avenir dans le liseré de lumière.",
    zh: "旧望远镜里积满了灰烬。她从一圈微光中读出未来。",
    jp: "古い望遠鏡には灰が詰まっている。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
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
