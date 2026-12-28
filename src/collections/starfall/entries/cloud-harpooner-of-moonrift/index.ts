import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Cloud Harpooner of Moonrift",
    es: "Arponero de nubes de Grietaluna",
    de: "Wolkenharpunier von Mondspalt",
    fr: "Harponneur des nuages de Faille-Lune",
    zh: "月隙峡的云海叉手",
    jp: "月裂きの峡谷の雲海の銛打ち",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. He knots the rope around his waist.",
    es: "Media cúpula cuelga sobre el barranco. Se anuda la cuerda a la cintura.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Er bindet sich das Seil um die Hüfte.",
    fr: "Une demi-coupole surplombe le ravin. Il noue la corde autour de sa taille.",
    zh: "半座穹顶悬在深谷上方。他把绳索系在腰间。",
    jp: "谷の上に半壊した丸屋根が張り出す。腰に綱を結びつける。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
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
          amount: 3,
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
