import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Tunnel Scout of Sootmarket",
    es: "Exploradora de túneles de Mercahollín",
    de: "Tunnelspäherin von Rußmarkt",
    fr: "Éclaireuse des tunnels de Marché de Suie",
    zh: "煤烟集的隧道斥候",
    jp: "煤の市の坑道の斥候",
  },
  flavor: {
    en: "Timetables sell for more than rubies. One ear stays close to the rail.",
    es: "Los horarios valen más que los rubíes. Un oído se mantiene junto al riel.",
    de: "Fahrpläne kosten mehr als Rubine. Ein Ohr bleibt dicht an der Schiene.",
    fr: "Les horaires valent plus que les rubis. Une oreille reste tout près du rail.",
    zh: "时刻表比红宝石还贵。一只耳朵紧贴铁轨。",
    jp: "時刻表はルビーより高く売れる。片耳をレールに寄せる。",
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
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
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
  abilityFamilies: [
    "modify-force",
    "attack-or-block",
    "mill",
    "generate-resource",
  ],
  abilityNotes: [],
  rules: {
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
