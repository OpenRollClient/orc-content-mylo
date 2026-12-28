import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Basalt Hound of Coppercut",
    es: "Sabueso de basalto de Tajo Cobre",
    de: "Basalthund von Kupferklamm",
    fr: "Limier de basalte de Faille de Cuivre",
    zh: "铜峡的玄岩猎犬",
    jp: "銅の峡谷の玄武岩の猟犬",
  },
  flavor: {
    en: "Whistles echo for miles. Hot pawprints cross the platform.",
    es: "Los silbatos resuenan a kilómetros. Huellas ardientes cruzan el andén.",
    de: "Die Pfiffe hallen kilometerweit. Heiße Pfotenspuren queren den Bahnsteig.",
    fr: "Les sifflets résonnent à des kilomètres. Des empreintes brûlantes traversent le quai.",
    zh: "汽笛声回荡数里。灼热的爪印横穿站台。",
    jp: "汽笛がはるか遠くまで響く。熱い足跡がホームを横切る。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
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
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
