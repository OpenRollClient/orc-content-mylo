import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Tunnel Scout of Kilnspire",
    es: "Exploradora de túneles de Torrefuego",
    de: "Tunnelspäherin von Ofenturm",
    fr: "Éclaireuse des tunnels de Tour-Fournaise",
    zh: "窑塔的隧道斥候",
    jp: "窯の塔の坑道の斥候",
  },
  flavor: {
    en: "The bricks still glow at midnight. One ear stays close to the rail.",
    es: "Los ladrillos aún brillan a medianoche. Un oído se mantiene junto al riel.",
    de: "Um Mitternacht glühen die Ziegel noch. Ein Ohr bleibt dicht an der Schiene.",
    fr: "Les briques rougeoient encore à minuit. Une oreille reste tout près du rail.",
    zh: "午夜时砖块仍泛着红光。一只耳朵紧贴铁轨。",
    jp: "真夜中も煉瓦は赤く光る。片耳をレールに寄せる。",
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
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
