import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Basalt Hound of Redspan",
    es: "Sabueso de basalto de Puente Rojo",
    de: "Basalthund von Rotbrück",
    fr: "Limier de basalte de Pont-Rouge",
    zh: "赤桥的玄岩猎犬",
    jp: "赤橋の玄武岩の猟犬",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. Hot pawprints cross the platform.",
    es: "La lava fluye bajo los durmientes. Huellas ardientes cruzan el andén.",
    de: "Unter den Schwellen fließt Lava. Heiße Pfotenspuren queren den Bahnsteig.",
    fr: "La lave coule sous les traverses. Des empreintes brûlantes traversent le quai.",
    zh: "岩浆在枕木下流淌。灼热的爪印横穿站台。",
    jp: "枕木の下を溶岩が流れる。熱い足跡がホームを横切る。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
