import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Steam Shroud of Redspan",
    es: "Manto de vapor de Puente Rojo",
    de: "Dampfmantel von Rotbrück",
    fr: "Chape de vapeur de Pont-Rouge",
    zh: "赤桥的蒸汽帷幕",
    jp: "赤橋の蒸気の帳",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. White clouds swallow the lanterns.",
    es: "La lava fluye bajo los durmientes. Nubes blancas devoran los faroles.",
    de: "Unter den Schwellen fließt Lava. Weiße Wolken verschlucken die Laternen.",
    fr: "La lave coule sous les traverses. Des nuages blancs avalent les lanternes.",
    zh: "岩浆在枕木下流淌。白云吞没了灯火。",
    jp: "枕木の下を溶岩が流れる。白い雲が灯をのみ込む。",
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
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
