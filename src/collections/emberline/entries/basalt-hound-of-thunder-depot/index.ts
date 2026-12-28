import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Basalt Hound of Thunder Depot",
    es: "Sabueso de basalto de Patio Trueno",
    de: "Basalthund von Donnerhof",
    fr: "Limier de basalte de Gare-Tonnerre",
    zh: "雷鸣车场的玄岩猎犬",
    jp: "雷鳴車庫の玄武岩の猟犬",
  },
  flavor: {
    en: "Rumbling begins long before the first train. Hot pawprints cross the platform.",
    es: "El estruendo se adelanta al primer tren. Huellas ardientes cruzan el andén.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Heiße Pfotenspuren queren den Bahnsteig.",
    fr: "Le grondement précède de loin le premier train. Des empreintes brûlantes traversent le quai.",
    zh: "头班车未到，轰鸣早已响起。灼热的爪印横穿站台。",
    jp: "始発のはるか前から地鳴りがする。熱い足跡がホームを横切る。",
  },
  source: {
    collection: "emberline",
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
  abilityFamilies: ["mill", "draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
