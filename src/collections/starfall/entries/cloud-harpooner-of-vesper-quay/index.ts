import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Cloud Harpooner of Vesper Quay",
    es: "Arponero de nubes de Muelle Vespertino",
    de: "Wolkenharpunier von Abendkai",
    fr: "Harponneur des nuages de Quai du Soir",
    zh: "暮光码头的云海叉手",
    jp: "夕暮れの埠頭の雲海の銛打ち",
  },
  flavor: {
    en: "The last ships dock above the clouds. He knots the rope around his waist.",
    es: "Las últimas naves atracan sobre las nubes. Se anuda la cuerda a la cintura.",
    de: "Die letzten Schiffe legen über den Wolken an. Er bindet sich das Seil um die Hüfte.",
    fr: "Les derniers navires accostent au-dessus des nuages. Il noue la corde autour de sa taille.",
    zh: "末班船停靠在云层之上。他把绳索系在腰间。",
    jp: "最終便は雲の上に着く。腰に綱を結びつける。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block", "damage-or-reflection"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
