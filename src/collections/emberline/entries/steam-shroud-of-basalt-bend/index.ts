import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Steam Shroud of Basalt Bend",
    es: "Manto de vapor de Curvabasalto",
    de: "Dampfmantel von Basaltbogen",
    fr: "Chape de vapeur de Boucle de Basalte",
    zh: "玄武岩弯道的蒸汽帷幕",
    jp: "玄武岩のカーブの蒸気の帳",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. White clouds swallow the lanterns.",
    es: "La quebrada se traga primero el último vagón. Nubes blancas devoran los faroles.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Weiße Wolken verschlucken die Laternen.",
    fr: "Le ravin avale le dernier wagon en premier. Des nuages blancs avalent les lanternes.",
    zh: "峡谷先吞下末节车厢。白云吞没了灯火。",
    jp: "谷は最後尾の車両からのみ込む。白い雲が灯をのみ込む。",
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
          kind: "mill-opponent",
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
