import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Steam Shroud of Cinder Junction",
    es: "Manto de vapor de Cruce Ceniza",
    de: "Dampfmantel von Aschenkreuz",
    fr: "Chape de vapeur de Croisée des Cendres",
    zh: "灰烬枢纽的蒸汽帷幕",
    jp: "灰の分岐点の蒸気の帳",
  },
  flavor: {
    en: "Three rails vanish into black snow. White clouds swallow the lanterns.",
    es: "Tres rieles se pierden en la nieve negra. Nubes blancas devoran los faroles.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Weiße Wolken verschlucken die Laternen.",
    fr: "Trois rails disparaissent sous la neige noire. Des nuages blancs avalent les lanternes.",
    zh: "三条铁轨消失在黑雪中。白云吞没了灯火。",
    jp: "三本のレールが黒い雪に消える。白い雲が灯をのみ込む。",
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
          kind: "mill-opponent",
          amount: 5,
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
