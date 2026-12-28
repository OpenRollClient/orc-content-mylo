import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Basalt Hound of Firemouth",
    es: "Sabueso de basalto de Bocafuego",
    de: "Basalthund von Feuerschlund",
    fr: "Limier de basalte de Gueule-de-Feu",
    zh: "火喉口的玄岩猎犬",
    jp: "火吹き口の玄武岩の猟犬",
  },
  flavor: {
    en: "The mountain breathes through iron grates. Hot pawprints cross the platform.",
    es: "La montaña respira por rejillas de hierro. Huellas ardientes cruzan el andén.",
    de: "Der Berg atmet durch Eisengitter. Heiße Pfotenspuren queren den Bahnsteig.",
    fr: "La montagne respire à travers des grilles de fer. Des empreintes brûlantes traversent le quai.",
    zh: "山峦透过铁栅呼吸。灼热的爪印横穿站台。",
    jp: "山が鉄格子越しに息をする。熱い足跡がホームを横切る。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
  abilityFamilies: ["mill", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
