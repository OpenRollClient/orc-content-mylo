import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Basalt Hound of Kilnspire",
    es: "Sabueso de basalto de Torrefuego",
    de: "Basalthund von Ofenturm",
    fr: "Limier de basalte de Tour-Fournaise",
    zh: "窑塔的玄岩猎犬",
    jp: "窯の塔の玄武岩の猟犬",
  },
  flavor: {
    en: "The bricks still glow at midnight. Hot pawprints cross the platform.",
    es: "Los ladrillos aún brillan a medianoche. Huellas ardientes cruzan el andén.",
    de: "Um Mitternacht glühen die Ziegel noch. Heiße Pfotenspuren queren den Bahnsteig.",
    fr: "Les briques rougeoient encore à minuit. Des empreintes brûlantes traversent le quai.",
    zh: "午夜时砖块仍泛着红光。灼热的爪印横穿站台。",
    jp: "真夜中も煉瓦は赤く光る。熱い足跡がホームを横切る。",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
