import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Tunnel Scout of Firemouth",
    es: "Exploradora de túneles de Bocafuego",
    de: "Tunnelspäherin von Feuerschlund",
    fr: "Éclaireuse des tunnels de Gueule-de-Feu",
    zh: "火喉口的隧道斥候",
    jp: "火吹き口の坑道の斥候",
  },
  flavor: {
    en: "The mountain breathes through iron grates. One ear stays close to the rail.",
    es: "La montaña respira por rejillas de hierro. Un oído se mantiene junto al riel.",
    de: "Der Berg atmet durch Eisengitter. Ein Ohr bleibt dicht an der Schiene.",
    fr: "La montagne respire à travers des grilles de fer. Une oreille reste tout près du rail.",
    zh: "山峦透过铁栅呼吸。一只耳朵紧贴铁轨。",
    jp: "山が鉄格子越しに息をする。片耳をレールに寄せる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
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
