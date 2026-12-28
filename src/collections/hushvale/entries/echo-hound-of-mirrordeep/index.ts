import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Echo Hound of Mirrordeep",
    es: "Sabueso de ecos de Lagunahonda",
    de: "Echohund von Spiegelgrund",
    fr: "Limier des échos de Lac-Miroir",
    zh: "镜底潭的追声犬",
    jp: "鏡ヶ淵のこだま猟犬",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. One ear follows the singer, the other the song.",
    es: "El lago aún refleja el antiguo campanario. Una oreja sigue al cantante y la otra, al canto.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Le lac reflète encore l’ancien clocher. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "湖里还映着旧钟楼。一只耳朵追歌者，另一只追歌声。",
    jp: "湖には今も昔の鐘楼が映る。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
