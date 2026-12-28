import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Night Heron of Glasspeak",
    es: "Garza nocturna de Picocristal",
    de: "Nachtreiher von Glasgipfel",
    fr: "Héron nocturne de Pic-de-Verre",
    zh: "琉璃峰的夜鹭",
    jp: "硝子峰の夜鷺",
  },
  flavor: {
    en: "The summit was once a lens. It fishes for stars in still pools.",
    es: "La cima fue una lente. Pesca estrellas en aguas quietas.",
    de: "Der Gipfel war einst eine Linse. Er fischt in stillen Teichen nach Sternen.",
    fr: "Le sommet était jadis une lentille. Il pêche des étoiles dans les eaux calmes.",
    zh: "山巅曾是一枚透镜。它在静水中捞取星辰。",
    jp: "山頂はかつて一枚のレンズだった。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "attack-or-block",
    "mill",
    "generate-resource",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
