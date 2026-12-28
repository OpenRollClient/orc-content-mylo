import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Root Navigator of Rosethorn",
    es: "Guía de raíces de Rosalzarza",
    de: "Wurzellotse von Rosendorn",
    fr: "Pilote des racines de Roncefleur",
    zh: "蔷棘堡的引根师",
    jp: "茨の砦の根の水先案内人",
  },
  flavor: {
    en: "The watchtower blooms in winter. He steers by tapping the oldest root.",
    es: "La atalaya florece en invierno. Marca el rumbo con golpes en la raíz más vieja.",
    de: "Der Wachturm blüht im Winter. Er klopft den Kurs auf die älteste Wurzel.",
    fr: "La tour de guet fleurit en hiver. Il indique le cap en tapotant la plus vieille racine.",
    zh: "望楼在严冬开花。他轻叩最老的树根，为城指路。",
    jp: "冬になると物見塔に花が咲く。最古の根を叩いて進路を伝える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
