import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Cloud Harpooner of Glasspeak",
    es: "Arponero de nubes de Picocristal",
    de: "Wolkenharpunier von Glasgipfel",
    fr: "Harponneur des nuages de Pic-de-Verre",
    zh: "琉璃峰的云海叉手",
    jp: "硝子峰の雲海の銛打ち",
  },
  flavor: {
    en: "The summit was once a lens. He knots the rope around his waist.",
    es: "La cima fue una lente. Se anuda la cuerda a la cintura.",
    de: "Der Gipfel war einst eine Linse. Er bindet sich das Seil um die Hüfte.",
    fr: "Le sommet était jadis une lentille. Il noue la corde autour de sa taille.",
    zh: "山巅曾是一枚透镜。他把绳索系在腰间。",
    jp: "山頂はかつて一枚のレンズだった。腰に綱を結びつける。",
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
