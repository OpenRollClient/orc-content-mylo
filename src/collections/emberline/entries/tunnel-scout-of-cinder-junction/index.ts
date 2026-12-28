import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Tunnel Scout of Cinder Junction",
    es: "Exploradora de túneles de Cruce Ceniza",
    de: "Tunnelspäherin von Aschenkreuz",
    fr: "Éclaireuse des tunnels de Croisée des Cendres",
    zh: "灰烬枢纽的隧道斥候",
    jp: "灰の分岐点の坑道の斥候",
  },
  flavor: {
    en: "Three rails vanish into black snow. One ear stays close to the rail.",
    es: "Tres rieles se pierden en la nieve negra. Un oído se mantiene junto al riel.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Ein Ohr bleibt dicht an der Schiene.",
    fr: "Trois rails disparaissent sous la neige noire. Une oreille reste tout près du rail.",
    zh: "三条铁轨消失在黑雪中。一只耳朵紧贴铁轨。",
    jp: "三本のレールが黒い雪に消える。片耳をレールに寄せる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
