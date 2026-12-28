import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Tunnel Scout of Basalt Bend",
    es: "Exploradora de túneles de Curvabasalto",
    de: "Tunnelspäherin von Basaltbogen",
    fr: "Éclaireuse des tunnels de Boucle de Basalte",
    zh: "玄武岩弯道的隧道斥候",
    jp: "玄武岩のカーブの坑道の斥候",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. One ear stays close to the rail.",
    es: "La quebrada se traga primero el último vagón. Un oído se mantiene junto al riel.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Ein Ohr bleibt dicht an der Schiene.",
    fr: "Le ravin avale le dernier wagon en premier. Une oreille reste tout près du rail.",
    zh: "峡谷先吞下末节车厢。一只耳朵紧贴铁轨。",
    jp: "谷は最後尾の車両からのみ込む。片耳をレールに寄せる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
