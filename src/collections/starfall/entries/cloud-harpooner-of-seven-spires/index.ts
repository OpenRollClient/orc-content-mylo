import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "167",
  name: {
    en: "Cloud Harpooner of Seven Spires",
    es: "Arponero de nubes de Siete Agujas",
    de: "Wolkenharpunier von Siebenspitz",
    fr: "Harponneur des nuages de Sept-Flèches",
    zh: "七尖塔的云海叉手",
    jp: "七つの尖塔の雲海の銛打ち",
  },
  flavor: {
    en: "Only six shadows cross the plaza. He knots the rope around his waist.",
    es: "Solo seis sombras cruzan la plaza. Se anuda la cuerda a la cintura.",
    de: "Nur sechs Schatten wandern über den Platz. Er bindet sich das Seil um die Hüfte.",
    fr: "Six ombres seulement traversent la place. Il noue la corde autour de sa taille.",
    zh: "广场上只掠过六道影子。他把绳索系在腰间。",
    jp: "広場を横切る影は六つしかない。腰に綱を結びつける。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 3,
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
