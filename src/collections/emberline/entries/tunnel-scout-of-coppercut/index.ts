import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Tunnel Scout of Coppercut",
    es: "Exploradora de túneles de Tajo Cobre",
    de: "Tunnelspäherin von Kupferklamm",
    fr: "Éclaireuse des tunnels de Faille de Cuivre",
    zh: "铜峡的隧道斥候",
    jp: "銅の峡谷の坑道の斥候",
  },
  flavor: {
    en: "Whistles echo for miles. One ear stays close to the rail.",
    es: "Los silbatos resuenan a kilómetros. Un oído se mantiene junto al riel.",
    de: "Die Pfiffe hallen kilometerweit. Ein Ohr bleibt dicht an der Schiene.",
    fr: "Les sifflets résonnent à des kilomètres. Une oreille reste tout près du rail.",
    zh: "汽笛声回荡数里。一只耳朵紧贴铁轨。",
    jp: "汽笛がはるか遠くまで響く。片耳をレールに寄せる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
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
