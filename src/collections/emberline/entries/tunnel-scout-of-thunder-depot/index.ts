import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Tunnel Scout of Thunder Depot",
    es: "Exploradora de túneles de Patio Trueno",
    de: "Tunnelspäherin von Donnerhof",
    fr: "Éclaireuse des tunnels de Gare-Tonnerre",
    zh: "雷鸣车场的隧道斥候",
    jp: "雷鳴車庫の坑道の斥候",
  },
  flavor: {
    en: "Rumbling begins long before the first train. One ear stays close to the rail.",
    es: "El estruendo se adelanta al primer tren. Un oído se mantiene junto al riel.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Ein Ohr bleibt dicht an der Schiene.",
    fr: "Le grondement précède de loin le premier train. Une oreille reste tout près du rail.",
    zh: "头班车未到，轰鸣早已响起。一只耳朵紧贴铁轨。",
    jp: "始発のはるか前から地鳴りがする。片耳をレールに寄せる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: ["Fury"],
  force: 2,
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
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
  abilityFamilies: [
    "modify-force",
    "attack-or-block",
    "mill",
    "generate-resource",
  ],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
