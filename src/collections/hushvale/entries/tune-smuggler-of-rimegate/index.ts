import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Tune Smuggler of Rimegate",
    es: "Contrabandista de melodías de Puerta de Escarcha",
    de: "Melodienschmuggler von Reiftor",
    fr: "Contrebandier de mélodies de Porte-Givre",
    zh: "霜关的贩曲客",
    jp: "霜ヶ関の旋律の密売人",
  },
  flavor: {
    en: "Frost seals the pass before sundown. He slips a waltz past the gates in a cough.",
    es: "La escarcha sella el paso antes del ocaso. Esconde un vals en una tos para cruzar la puerta.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Le givre scelle le col avant le couchant. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "天未黑，霜已封关。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "日暮れを待たず、霜が峠を閉ざす。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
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
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
