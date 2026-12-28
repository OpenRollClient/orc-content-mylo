import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Night Heron of Cinderwatch",
    es: "Garza nocturna de Vigía Gris",
    de: "Nachtreiher von Aschenwacht",
    fr: "Héron nocturne de Guet-de-Cendre",
    zh: "烬望台的夜鹭",
    jp: "灰の見張り台の夜鷺",
  },
  flavor: {
    en: "Ash fills the old telescope. It fishes for stars in still pools.",
    es: "La ceniza llena el viejo telescopio. Pesca estrellas en aguas quietas.",
    de: "Das alte Fernrohr ist voller Asche. Er fischt in stillen Teichen nach Sternen.",
    fr: "Le vieux télescope est plein de cendres. Il pêche des étoiles dans les eaux calmes.",
    zh: "旧望远镜里积满了灰烬。它在静水中捞取星辰。",
    jp: "古い望遠鏡には灰が詰まっている。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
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
