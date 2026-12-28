import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Cloud Harpooner of Kitehaven",
    es: "Arponero de nubes de Puerto Cometa",
    de: "Wolkenharpunier von Drachenhafen",
    fr: "Harponneur des nuages de Port-aux-Cerfs-Volants",
    zh: "风筝港的云海叉手",
    jp: "凧の港の雲海の銛打ち",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. He knots the rope around his waist.",
    es: "Las alas de seda se agolpan en los amarres. Se anuda la cuerda a la cintura.",
    de: "An den Pollern drängen sich Seidenflügel. Er bindet sich das Seil um die Hüfte.",
    fr: "Des ailes de soie se pressent aux amarres. Il noue la corde autour de sa taille.",
    zh: "系船桩旁挤满了丝绸羽翼。他把绳索系在腰间。",
    jp: "係留杭には絹の翼がひしめく。腰に綱を結びつける。",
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
