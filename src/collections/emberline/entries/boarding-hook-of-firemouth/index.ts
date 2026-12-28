import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Boarding Hook of Firemouth",
    es: "Garfio de abordaje de Bocafuego",
    de: "Enterhaken von Feuerschlund",
    fr: "Grappin d’abordage de Gueule-de-Feu",
    zh: "火喉口的登车钩",
    jp: "火吹き口の乗り込み鉤",
  },
  flavor: {
    en: "The mountain breathes through iron grates. The tip bears a hundred scratches.",
    es: "La montaña respira por rejillas de hierro. La punta lleva cien arañazos.",
    de: "Der Berg atmet durch Eisengitter. Hundert Kratzer zieren die Spitze.",
    fr: "La montagne respire à travers des grilles de fer. La pointe porte cent éraflures.",
    zh: "山峦透过铁栅呼吸。钩尖布满了上百道划痕。",
    jp: "山が鉄格子越しに息をする。鉤先には百もの傷が刻まれている。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 4,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "modify-force",
    "weapon-attachment",
    "mill",
    "draw",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
