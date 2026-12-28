import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Bridge Mender of Tideglass",
    es: "Reparador de puentes de Mareavidrio",
    de: "Brückenbauer von Flutglas",
    fr: "Raccommodeur de ponts de Verremarée",
    zh: "潮镜台的修桥匠",
    jp: "潮鏡台の橋直し",
  },
  flavor: {
    en: "Each tide uncovers another mirror. Even a single plank can reunite families.",
    es: "Cada marea descubre otro espejo. Basta un tablón para reunir a una familia.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Ein Brett kann Familien wieder vereinen.",
    fr: "Chaque marée découvre un autre miroir. Une planche suffit parfois à réunir une famille.",
    zh: "每次潮来，又有一面镜子显露。一块木板也能让家人团聚。",
    jp: "潮が動くたび、また一枚の鏡が現れる。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "attack",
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
  abilityFamilies: ["generate-resource", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "hero",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
