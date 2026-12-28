import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Rooftop Ferrywoman of Reedspire",
    es: "Barquera de los tejados de Torrejunco",
    de: "Dachfährfrau von Schilfturm",
    fr: "Passeuse des toits de Tour-Roseau",
    zh: "芦苇塔的屋脊渡娘",
    jp: "葦の塔の屋根伝いの渡し守",
  },
  flavor: {
    en: "Herons nest above the flood line. Chimneys serve as mooring posts.",
    es: "Las garzas anidan sobre la marca de la crecida. Las chimeneas sirven de amarras.",
    de: "Reiher nisten über der Hochwassermarke. Schornsteine dienen als Poller.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Les cheminées servent de bornes d’amarrage.",
    zh: "苍鹭在洪痕上方筑巢。烟囱成了系船桩。",
    jp: "水の跡より高く、サギが巣を編む。煙突に舟をつなぐ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
