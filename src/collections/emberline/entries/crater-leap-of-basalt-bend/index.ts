import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Crater Leap of Basalt Bend",
    es: "Salto del cráter de Curvabasalto",
    de: "Kratersprung von Basaltbogen",
    fr: "Saut du cratère de Boucle de Basalte",
    zh: "玄武岩弯道的越火口术",
    jp: "玄武岩のカーブの火口越え",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. For one heartbeat, the wheels fly.",
    es: "La quebrada se traga primero el último vagón. Por un instante, las ruedas vuelan.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Einen Herzschlag lang fliegen die Räder.",
    fr: "Le ravin avale le dernier wagon en premier. Le temps d’un battement, les roues volent.",
    zh: "峡谷先吞下末节车厢。一瞬间，车轮腾空而起。",
    jp: "谷は最後尾の車両からのみ込む。心臓が一度打つ間、車輪は空を飛ぶ。",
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
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
