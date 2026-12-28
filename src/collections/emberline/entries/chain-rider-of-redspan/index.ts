import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "Chain Rider of Redspan",
    es: "Jinete de cadenas de Puente Rojo",
    de: "Kettenreiter von Rotbrück",
    fr: "Cavalier des chaînes de Pont-Rouge",
    zh: "赤桥的链骑手",
    jp: "赤橋の鎖乗り",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. The safest seat swings between cars.",
    es: "La lava fluye bajo los durmientes. El asiento más seguro cuelga entre vagones.",
    de: "Unter den Schwellen fließt Lava. Der sicherste Sitz schwingt zwischen den Wagen.",
    fr: "La lave coule sous les traverses. Le siège le plus sûr se balance entre les wagons.",
    zh: "岩浆在枕木下流淌。最安全的座位悬在车厢之间。",
    jp: "枕木の下を溶岩が流れる。一番安全な席は車両の間で揺れる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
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
