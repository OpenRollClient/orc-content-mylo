import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Night Heron of Seven Spires",
    es: "Garza nocturna de Siete Agujas",
    de: "Nachtreiher von Siebenspitz",
    fr: "Héron nocturne de Sept-Flèches",
    zh: "七尖塔的夜鹭",
    jp: "七つの尖塔の夜鷺",
  },
  flavor: {
    en: "Only six shadows cross the plaza. It fishes for stars in still pools.",
    es: "Solo seis sombras cruzan la plaza. Pesca estrellas en aguas quietas.",
    de: "Nur sechs Schatten wandern über den Platz. Er fischt in stillen Teichen nach Sternen.",
    fr: "Six ombres seulement traversent la place. Il pêche des étoiles dans les eaux calmes.",
    zh: "广场上只掠过六道影子。它在静水中捞取星辰。",
    jp: "広場を横切る影は六つしかない。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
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
