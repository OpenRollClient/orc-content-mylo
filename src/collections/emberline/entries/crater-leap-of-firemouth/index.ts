import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Crater Leap of Firemouth",
    es: "Salto del cráter de Bocafuego",
    de: "Kratersprung von Feuerschlund",
    fr: "Saut du cratère de Gueule-de-Feu",
    zh: "火喉口的越火口术",
    jp: "火吹き口の火口越え",
  },
  flavor: {
    en: "The mountain breathes through iron grates. For one heartbeat, the wheels fly.",
    es: "La montaña respira por rejillas de hierro. Por un instante, las ruedas vuelan.",
    de: "Der Berg atmet durch Eisengitter. Einen Herzschlag lang fliegen die Räder.",
    fr: "La montagne respire à travers des grilles de fer. Le temps d’un battement, les roues volent.",
    zh: "山峦透过铁栅呼吸。一瞬间，车轮腾空而起。",
    jp: "山が鉄格子越しに息をする。心臓が一度打つ間、車輪は空を飛ぶ。",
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
          restrictedKindFlags: ["Talisman"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
