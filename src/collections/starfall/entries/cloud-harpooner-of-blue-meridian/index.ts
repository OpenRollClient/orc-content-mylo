import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Cloud Harpooner of Blue Meridian",
    es: "Arponero de nubes de Meridiano Azul",
    de: "Wolkenharpunier von Blaumeridian",
    fr: "Harponneur des nuages de Méridien Bleu",
    zh: "蓝子午线的云海叉手",
    jp: "青の子午線の雲海の銛打ち",
  },
  flavor: {
    en: "A cobalt line divides the ruins. He knots the rope around his waist.",
    es: "Una línea de cobalto divide las ruinas. Se anuda la cuerda a la cintura.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Er bindet sich das Seil um die Hüfte.",
    fr: "Un trait bleu cobalt divise les ruines. Il noue la corde autour de sa taille.",
    zh: "一道钴蓝色的线横贯废墟。他把绳索系在腰间。",
    jp: "瑠璃色の線が廃墟を二分する。腰に綱を結びつける。",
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
  cost: 3,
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
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
