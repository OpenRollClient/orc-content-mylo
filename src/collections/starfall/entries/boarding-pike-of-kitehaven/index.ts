import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Boarding Pike of Kitehaven",
    es: "Pica de abordaje de Puerto Cometa",
    de: "Enterspieß von Drachenhafen",
    fr: "Pique d’abordage de Port-aux-Cerfs-Volants",
    zh: "风筝港的登船长矛",
    jp: "凧の港の斬り込み槍",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. Star iron glints at the tip.",
    es: "Las alas de seda se agolpan en los amarres. El hierro estelar reluce en la punta.",
    de: "An den Pollern drängen sich Seidenflügel. An der Spitze blitzt Sterneneisen.",
    fr: "Des ailes de soie se pressent aux amarres. Du fer stellaire brille à la pointe.",
    zh: "系船桩旁挤满了丝绸羽翼。矛尖闪着星铁的寒光。",
    jp: "係留杭には絹の翼がひしめく。穂先で星の鉄がきらめく。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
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
      trigger: "bearer-attack",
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
    "weapon-attachment",
    "modify-force",
    "generate-resource",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
