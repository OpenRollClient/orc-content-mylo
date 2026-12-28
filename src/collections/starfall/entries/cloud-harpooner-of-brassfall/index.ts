import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Cloud Harpooner of Brassfall",
    es: "Arponero de nubes de Salto de Latón",
    de: "Wolkenharpunier von Messingfall",
    fr: "Harponneur des nuages de Chute-de-Laiton",
    zh: "黄铜瀑的云海叉手",
    jp: "真鍮の滝の雲海の銛打ち",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. He knots the rope around his waist.",
    es: "Engranajes rotos atascan la cascada. Se anuda la cuerda a la cintura.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Er bindet sich das Seil um die Hüfte.",
    fr: "Des rouages brisés obstruent la cascade. Il noue la corde autour de sa taille.",
    zh: "破碎的齿轮堵住了瀑布。他把绳索系在腰间。",
    jp: "壊れた歯車が滝の流れをせき止める。腰に綱を結びつける。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
