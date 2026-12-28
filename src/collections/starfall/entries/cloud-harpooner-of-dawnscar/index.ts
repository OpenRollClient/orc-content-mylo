import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "151",
  name: {
    en: "Cloud Harpooner of Dawnscar",
    es: "Arponero de nubes de Cicatriz del Alba",
    de: "Wolkenharpunier von Morgennarbe",
    fr: "Harponneur des nuages de Cicatrice du Jour",
    zh: "晓痕谷的云海叉手",
    jp: "暁の傷跡の雲海の銛打ち",
  },
  flavor: {
    en: "The crater still glows before sunrise. He knots the rope around his waist.",
    es: "El cráter aún brilla antes del amanecer. Se anuda la cuerda a la cintura.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Er bindet sich das Seil um die Hüfte.",
    fr: "Le cratère luit encore avant l’aube. Il noue la corde autour de sa taille.",
    zh: "日出前，陨坑仍泛着微光。他把绳索系在腰间。",
    jp: "日の出前には今も隕石孔が光る。腰に綱を結びつける。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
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
          amount: 1,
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
