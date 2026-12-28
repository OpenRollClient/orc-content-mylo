import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Crater Leap of Redspan",
    es: "Salto del cráter de Puente Rojo",
    de: "Kratersprung von Rotbrück",
    fr: "Saut du cratère de Pont-Rouge",
    zh: "赤桥的越火口术",
    jp: "赤橋の火口越え",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. For one heartbeat, the wheels fly.",
    es: "La lava fluye bajo los durmientes. Por un instante, las ruedas vuelan.",
    de: "Unter den Schwellen fließt Lava. Einen Herzschlag lang fliegen die Räder.",
    fr: "La lave coule sous les traverses. Le temps d’un battement, les roues volent.",
    zh: "岩浆在枕木下流淌。一瞬间，车轮腾空而起。",
    jp: "枕木の下を溶岩が流れる。心臓が一度打つ間、車輪は空を飛ぶ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
