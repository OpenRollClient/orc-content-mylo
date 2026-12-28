import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Steam Shroud of Firemouth",
    es: "Manto de vapor de Bocafuego",
    de: "Dampfmantel von Feuerschlund",
    fr: "Chape de vapeur de Gueule-de-Feu",
    zh: "火喉口的蒸汽帷幕",
    jp: "火吹き口の蒸気の帳",
  },
  flavor: {
    en: "The mountain breathes through iron grates. White clouds swallow the lanterns.",
    es: "La montaña respira por rejillas de hierro. Nubes blancas devoran los faroles.",
    de: "Der Berg atmet durch Eisengitter. Weiße Wolken verschlucken die Laternen.",
    fr: "La montagne respire à travers des grilles de fer. Des nuages blancs avalent les lanternes.",
    zh: "山峦透过铁栅呼吸。白云吞没了灯火。",
    jp: "山が鉄格子越しに息をする。白い雲が灯をのみ込む。",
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
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
