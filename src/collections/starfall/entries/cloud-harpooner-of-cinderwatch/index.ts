import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Cloud Harpooner of Cinderwatch",
    es: "Arponero de nubes de Vigía Gris",
    de: "Wolkenharpunier von Aschenwacht",
    fr: "Harponneur des nuages de Guet-de-Cendre",
    zh: "烬望台的云海叉手",
    jp: "灰の見張り台の雲海の銛打ち",
  },
  flavor: {
    en: "Ash fills the old telescope. He knots the rope around his waist.",
    es: "La ceniza llena el viejo telescopio. Se anuda la cuerda a la cintura.",
    de: "Das alte Fernrohr ist voller Asche. Er bindet sich das Seil um die Hüfte.",
    fr: "Le vieux télescope est plein de cendres. Il noue la corde autour de sa taille.",
    zh: "旧望远镜里积满了灰烬。他把绳索系在腰间。",
    jp: "古い望遠鏡には灰が詰まっている。腰に綱を結びつける。",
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
  cost: 3,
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
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
