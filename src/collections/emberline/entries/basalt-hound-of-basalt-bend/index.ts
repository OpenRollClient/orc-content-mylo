import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Basalt Hound of Basalt Bend",
    es: "Sabueso de basalto de Curvabasalto",
    de: "Basalthund von Basaltbogen",
    fr: "Limier de basalte de Boucle de Basalte",
    zh: "玄武岩弯道的玄岩猎犬",
    jp: "玄武岩のカーブの玄武岩の猟犬",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. Hot pawprints cross the platform.",
    es: "La quebrada se traga primero el último vagón. Huellas ardientes cruzan el andén.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Heiße Pfotenspuren queren den Bahnsteig.",
    fr: "Le ravin avale le dernier wagon en premier. Des empreintes brûlantes traversent le quai.",
    zh: "峡谷先吞下末节车厢。灼热的爪印横穿站台。",
    jp: "谷は最後尾の車両からのみ込む。熱い足跡がホームを横切る。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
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
