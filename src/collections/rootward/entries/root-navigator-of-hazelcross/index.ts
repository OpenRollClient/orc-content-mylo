import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Root Navigator of Hazelcross",
    es: "Guía de raíces de Cruceavellano",
    de: "Wurzellotse von Haselkreuz",
    fr: "Pilote des racines de Croix-Noisette",
    zh: "榛木关的引根师",
    jp: "榛の辻の根の水先案内人",
  },
  flavor: {
    en: "Two roads cross on a living branch. He steers by tapping the oldest root.",
    es: "Dos caminos se cruzan en una rama viva. Marca el rumbo con golpes en la raíz más vieja.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Er klopft den Kurs auf die älteste Wurzel.",
    fr: "Deux chemins se croisent sur une branche vivante. Il indique le cap en tapotant la plus vieille racine.",
    zh: "两条路在活树枝上交会。他轻叩最老的树根，为城指路。",
    jp: "生きた枝の上で二つの道が交わる。最古の根を叩いて進路を伝える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: ["Fury"],
  force: 1,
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
