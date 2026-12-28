import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "198",
  name: {
    en: "Echo Hound of Thorncourt",
    es: "Sabueso de ecos de Patio de Zarzas",
    de: "Echohund von Dornhof",
    fr: "Limier des échos de Cour-des-Ronces",
    zh: "荆棘庭的追声犬",
    jp: "茨の庭のこだま猟犬",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. One ear follows the singer, the other the song.",
    es: "Los jueces multan a los zorzales cada amanecer. Una oreja sigue al cantante y la otra, al canto.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "每天清晨，法官都给画眉鸟开罚单。一只耳朵追歌者，另一只追歌声。",
    jp: "毎朝、裁判官はツグミに罰金を科す。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
          kind: "draw",
          amount: 1,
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
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
