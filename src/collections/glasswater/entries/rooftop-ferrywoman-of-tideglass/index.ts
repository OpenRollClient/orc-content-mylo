import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Rooftop Ferrywoman of Tideglass",
    es: "Barquera de los tejados de Mareavidrio",
    de: "Dachfährfrau von Flutglas",
    fr: "Passeuse des toits de Verremarée",
    zh: "潮镜台的屋脊渡娘",
    jp: "潮鏡台の屋根伝いの渡し守",
  },
  flavor: {
    en: "Each tide uncovers another mirror. Chimneys serve as mooring posts.",
    es: "Cada marea descubre otro espejo. Las chimeneas sirven de amarras.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Schornsteine dienen als Poller.",
    fr: "Chaque marée découvre un autre miroir. Les cheminées servent de bornes d’amarrage.",
    zh: "每次潮来，又有一面镜子显露。烟囱成了系船桩。",
    jp: "潮が動くたび、また一枚の鏡が現れる。煙突に舟をつなぐ。",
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
  cost: 1,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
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
