import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Ash Mirage of Basalt Bend",
    es: "Espejismo de ceniza de Curvabasalto",
    de: "Aschenbild von Basaltbogen",
    fr: "Mirage de cendre de Boucle de Basalte",
    zh: "玄武岩弯道的灰烬幻术",
    jp: "玄武岩のカーブの灰の蜃気楼",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. Two trains share a single shadow.",
    es: "La quebrada se traga primero el último vagón. Dos trenes comparten una sombra.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Zwei Züge teilen sich einen Schatten.",
    fr: "Le ravin avale le dernier wagon en premier. Deux trains partagent une seule ombre.",
    zh: "峡谷先吞下末节车厢。两列火车共用一道影子。",
    jp: "谷は最後尾の車両からのみ込む。二本の列車に影は一つ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 4,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
