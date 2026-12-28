import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Night Heron of Blue Meridian",
    es: "Garza nocturna de Meridiano Azul",
    de: "Nachtreiher von Blaumeridian",
    fr: "Héron nocturne de Méridien Bleu",
    zh: "蓝子午线的夜鹭",
    jp: "青の子午線の夜鷺",
  },
  flavor: {
    en: "A cobalt line divides the ruins. It fishes for stars in still pools.",
    es: "Una línea de cobalto divide las ruinas. Pesca estrellas en aguas quietas.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Er fischt in stillen Teichen nach Sternen.",
    fr: "Un trait bleu cobalt divise les ruines. Il pêche des étoiles dans les eaux calmes.",
    zh: "一道钴蓝色的线横贯废墟。它在静水中捞取星辰。",
    jp: "瑠璃色の線が廃墟を二分する。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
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
  abilityFamilies: ["attack-or-block", "mill", "generate-resource", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
