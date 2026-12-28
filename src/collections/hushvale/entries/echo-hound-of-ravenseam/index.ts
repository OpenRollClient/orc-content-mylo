import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Echo Hound of Ravenseam",
    es: "Sabueso de ecos de Costura del Cuervo",
    de: "Echohund von Rabensaum",
    fr: "Limier des échos de Fil-de-Corbeau",
    zh: "鸦羽坊的追声犬",
    jp: "烏縫町のこだま猟犬",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. One ear follows the singer, the other the song.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Una oreja sigue al cantante y la otra, al canto.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "裁缝把曲调缝进大衣的里子。一只耳朵追歌者，另一只追歌声。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。片耳は歌い手を、もう片耳は歌を追う。",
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
  cost: 2,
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
  ],
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
