import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Echo Hound of Velvetstairs",
    es: "Sabueso de ecos de Gradas de Terciopelo",
    de: "Echohund von Samtstiege",
    fr: "Limier des échos de Marches de Velours",
    zh: "绒阶巷的追声犬",
    jp: "ビロード坂のこだま猟犬",
  },
  flavor: {
    en: "Even the steps wear slippers here. One ear follows the singer, the other the song.",
    es: "Aquí hasta los peldaños llevan pantuflas. Una oreja sigue al cantante y la otra, al canto.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Ici, même les marches portent des chaussons. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "这里连台阶都穿着软底鞋。一只耳朵追歌者，另一只追歌声。",
    jp: "ここでは石段まで上履きを履く。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 1,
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
