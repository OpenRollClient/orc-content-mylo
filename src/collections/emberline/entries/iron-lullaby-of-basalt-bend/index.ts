import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Iron Lullaby of Basalt Bend",
    es: "Arrullo de hierro de Curvabasalto",
    de: "Eisernes Wiegenlied von Basaltbogen",
    fr: "Berceuse de fer de Boucle de Basalte",
    zh: "玄武岩弯道的铁之摇篮曲",
    jp: "玄武岩のカーブの鉄の子守歌",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. Even the rivets fall silent.",
    es: "La quebrada se traga primero el último vagón. Hasta los remaches callan.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Selbst die Nieten verstummen.",
    fr: "Le ravin avale le dernier wagon en premier. Même les rivets se taisent.",
    zh: "峡谷先吞下末节车厢。连铆钉也安静下来。",
    jp: "谷は最後尾の車両からのみ込む。リベットさえも静まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
