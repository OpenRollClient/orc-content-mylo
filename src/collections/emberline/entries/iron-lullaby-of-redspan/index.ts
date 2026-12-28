import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Iron Lullaby of Redspan",
    es: "Arrullo de hierro de Puente Rojo",
    de: "Eisernes Wiegenlied von Rotbrück",
    fr: "Berceuse de fer de Pont-Rouge",
    zh: "赤桥的铁之摇篮曲",
    jp: "赤橋の鉄の子守歌",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. Even the rivets fall silent.",
    es: "La lava fluye bajo los durmientes. Hasta los remaches callan.",
    de: "Unter den Schwellen fließt Lava. Selbst die Nieten verstummen.",
    fr: "La lave coule sous les traverses. Même les rivets se taisent.",
    zh: "岩浆在枕木下流淌。连铆钉也安静下来。",
    jp: "枕木の下を溶岩が流れる。リベットさえも静まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
