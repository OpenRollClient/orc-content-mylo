import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Chain Rider of Firemouth",
    es: "Jinete de cadenas de Bocafuego",
    de: "Kettenreiter von Feuerschlund",
    fr: "Cavalier des chaînes de Gueule-de-Feu",
    zh: "火喉口的链骑手",
    jp: "火吹き口の鎖乗り",
  },
  flavor: {
    en: "The mountain breathes through iron grates. The safest seat swings between cars.",
    es: "La montaña respira por rejillas de hierro. El asiento más seguro cuelga entre vagones.",
    de: "Der Berg atmet durch Eisengitter. Der sicherste Sitz schwingt zwischen den Wagen.",
    fr: "La montagne respire à travers des grilles de fer. Le siège le plus sûr se balance entre les wagons.",
    zh: "山峦透过铁栅呼吸。最安全的座位悬在车厢之间。",
    jp: "山が鉄格子越しに息をする。一番安全な席は車両の間で揺れる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
