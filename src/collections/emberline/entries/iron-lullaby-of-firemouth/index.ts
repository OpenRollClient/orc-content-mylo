import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Iron Lullaby of Firemouth",
    es: "Arrullo de hierro de Bocafuego",
    de: "Eisernes Wiegenlied von Feuerschlund",
    fr: "Berceuse de fer de Gueule-de-Feu",
    zh: "火喉口的铁之摇篮曲",
    jp: "火吹き口の鉄の子守歌",
  },
  flavor: {
    en: "The mountain breathes through iron grates. Even the rivets fall silent.",
    es: "La montaña respira por rejillas de hierro. Hasta los remaches callan.",
    de: "Der Berg atmet durch Eisengitter. Selbst die Nieten verstummen.",
    fr: "La montagne respire à travers des grilles de fer. Même les rivets se taisent.",
    zh: "山峦透过铁栅呼吸。连铆钉也安静下来。",
    jp: "山が鉄格子越しに息をする。リベットさえも静まる。",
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
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: [
    "mill",
    "draw",
    "damage-or-reflection",
    "generate-resource",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
