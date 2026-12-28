import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Crater Leap of Cinder Junction",
    es: "Salto del cráter de Cruce Ceniza",
    de: "Kratersprung von Aschenkreuz",
    fr: "Saut du cratère de Croisée des Cendres",
    zh: "灰烬枢纽的越火口术",
    jp: "灰の分岐点の火口越え",
  },
  flavor: {
    en: "Three rails vanish into black snow. For one heartbeat, the wheels fly.",
    es: "Tres rieles se pierden en la nieve negra. Por un instante, las ruedas vuelan.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Einen Herzschlag lang fliegen die Räder.",
    fr: "Trois rails disparaissent sous la neige noire. Le temps d’un battement, les roues volent.",
    zh: "三条铁轨消失在黑雪中。一瞬间，车轮腾空而起。",
    jp: "三本のレールが黒い雪に消える。心臓が一度打つ間、車輪は空を飛ぶ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
