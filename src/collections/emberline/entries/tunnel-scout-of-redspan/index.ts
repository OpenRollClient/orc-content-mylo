import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Tunnel Scout of Redspan",
    es: "Exploradora de túneles de Puente Rojo",
    de: "Tunnelspäherin von Rotbrück",
    fr: "Éclaireuse des tunnels de Pont-Rouge",
    zh: "赤桥的隧道斥候",
    jp: "赤橋の坑道の斥候",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. One ear stays close to the rail.",
    es: "La lava fluye bajo los durmientes. Un oído se mantiene junto al riel.",
    de: "Unter den Schwellen fließt Lava. Ein Ohr bleibt dicht an der Schiene.",
    fr: "La lave coule sous les traverses. Une oreille reste tout près du rail.",
    zh: "岩浆在枕木下流淌。一只耳朵紧贴铁轨。",
    jp: "枕木の下を溶岩が流れる。片耳をレールに寄せる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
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
          amount: 2,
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
