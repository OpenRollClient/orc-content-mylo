import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Night Heron of Vesper Quay",
    es: "Garza nocturna de Muelle Vespertino",
    de: "Nachtreiher von Abendkai",
    fr: "Héron nocturne de Quai du Soir",
    zh: "暮光码头的夜鹭",
    jp: "夕暮れの埠頭の夜鷺",
  },
  flavor: {
    en: "The last ships dock above the clouds. It fishes for stars in still pools.",
    es: "Las últimas naves atracan sobre las nubes. Pesca estrellas en aguas quietas.",
    de: "Die letzten Schiffe legen über den Wolken an. Er fischt in stillen Teichen nach Sternen.",
    fr: "Les derniers navires accostent au-dessus des nuages. Il pêche des étoiles dans les eaux calmes.",
    zh: "末班船停靠在云层之上。它在静水中捞取星辰。",
    jp: "最終便は雲の上に着く。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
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
      ],
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
