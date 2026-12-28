import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Root Navigator of Thistlegate",
    es: "Guía de raíces de Portacardos",
    de: "Wurzellotse von Disteltor",
    fr: "Pilote des racines de Porte-Chardon",
    zh: "蓟门的引根师",
    jp: "薊の門の根の水先案内人",
  },
  flavor: {
    en: "At dusk the gates fold like petals. He steers by tapping the oldest root.",
    es: "Al anochecer, las puertas se pliegan como pétalos. Marca el rumbo con golpes en la raíz más vieja.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Er klopft den Kurs auf die älteste Wurzel.",
    fr: "Au crépuscule, les portes se replient comme des pétales. Il indique le cap en tapotant la plus vieille racine.",
    zh: "暮色中，城门像花瓣一样合拢。他轻叩最老的树根，为城指路。",
    jp: "日暮れには門が花びらのように閉じる。最古の根を叩いて進路を伝える。",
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
  cost: 3,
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
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["attack-or-block", "damage-or-reflection", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
