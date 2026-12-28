import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Basalt Hound of Cinder Junction",
    es: "Sabueso de basalto de Cruce Ceniza",
    de: "Basalthund von Aschenkreuz",
    fr: "Limier de basalte de Croisée des Cendres",
    zh: "灰烬枢纽的玄岩猎犬",
    jp: "灰の分岐点の玄武岩の猟犬",
  },
  flavor: {
    en: "Three rails vanish into black snow. Hot pawprints cross the platform.",
    es: "Tres rieles se pierden en la nieve negra. Huellas ardientes cruzan el andén.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Heiße Pfotenspuren queren den Bahnsteig.",
    fr: "Trois rails disparaissent sous la neige noire. Des empreintes brûlantes traversent le quai.",
    zh: "三条铁轨消失在黑雪中。灼热的爪印横穿站台。",
    jp: "三本のレールが黒い雪に消える。熱い足跡がホームを横切る。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
