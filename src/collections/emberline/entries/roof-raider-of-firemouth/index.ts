import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Roof Raider of Firemouth",
    es: "Asaltante de techos de Bocafuego",
    de: "Dachräuber von Feuerschlund",
    fr: "Pillard des toits de Gueule-de-Feu",
    zh: "火喉口的车顶劫匪",
    jp: "火吹き口の屋根上の強盗",
  },
  flavor: {
    en: "The mountain breathes through iron grates. Boots drum above the mail car.",
    es: "La montaña respira por rejillas de hierro. Resuenan botas sobre el vagón postal.",
    de: "Der Berg atmet durch Eisengitter. Stiefel trommeln auf dem Postwagen.",
    fr: "La montagne respire à travers des grilles de fer. Des bottes martèlent le toit du wagon postal.",
    zh: "山峦透过铁栅呼吸。靴声在邮车顶上咚咚作响。",
    jp: "山が鉄格子越しに息をする。郵便車の屋根で靴音が響く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
