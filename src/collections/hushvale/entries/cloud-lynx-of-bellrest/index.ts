import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Cloud Lynx of Bellrest",
    es: "Lince nuboso de Campanadormida",
    de: "Wolkenluchs von Glockenruh",
    fr: "Lynx nébuleux de Cloche-Dormante",
    zh: "眠钟寺的云猞猁",
    jp: "眠り鐘の雲山猫",
  },
  flavor: {
    en: "The monks buried the clappers in spring. Its whiskers catch the first snow.",
    es: "Los monjes enterraron los badajos en primavera. Sus bigotes atrapan la primera nieve.",
    de: "Im Frühling begruben die Mönche die Klöppel. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Ses moustaches retiennent les premiers flocons.",
    zh: "僧人们在春天埋了钟舌。初雪挂在它的胡须上。",
    jp: "春、僧たちは鐘の舌を土に埋めた。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
