import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "135",
  name: {
    en: "Cloud Harpooner of Ghostcomb",
    es: "Arponero de nubes de Cresta Fantasma",
    de: "Wolkenharpunier von Geisterkamm",
    fr: "Harponneur des nuages de Crête Fantôme",
    zh: "幽灵岭的云海叉手",
    jp: "幻の尾根の雲海の銛打ち",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. He knots the rope around his waist.",
    es: "El viento silba entre torres vacías. Se anuda la cuerda a la cintura.",
    de: "Der Wind pfeift durch leere Türme. Er bindet sich das Seil um die Hüfte.",
    fr: "Le vent siffle entre les tours désertes. Il noue la corde autour de sa taille.",
    zh: "风穿过一排空塔，发出长啸。他把绳索系在腰间。",
    jp: "無人の塔の間で風がうなる。腰に綱を結びつける。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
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
          amount: 3,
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
