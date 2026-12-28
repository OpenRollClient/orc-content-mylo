import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Cloud Harpooner of Nightwell",
    es: "Arponero de nubes de Pozonoche",
    de: "Wolkenharpunier von Nachtbrunn",
    fr: "Harponneur des nuages de Puits-de-Nuit",
    zh: "夜井的云海叉手",
    jp: "夜の井戸の雲海の銛打ち",
  },
  flavor: {
    en: "Stars shine in the well at noon. He knots the rope around his waist.",
    es: "Las estrellas brillan en el pozo a mediodía. Se anuda la cuerda a la cintura.",
    de: "Mittags leuchten Sterne im Brunnen. Er bindet sich das Seil um die Hüfte.",
    fr: "À midi, des étoiles brillent dans le puits. Il noue la corde autour de sa taille.",
    zh: "正午，井中仍有星光。他把绳索系在腰间。",
    jp: "真昼でも井戸の中に星が光る。腰に綱を結びつける。",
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
  cost: 3,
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
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
