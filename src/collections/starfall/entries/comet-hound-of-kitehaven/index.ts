import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Comet Hound of Kitehaven",
    es: "Sabueso de cometas de Puerto Cometa",
    de: "Kometenhund von Drachenhafen",
    fr: "Limier des comètes de Port-aux-Cerfs-Volants",
    zh: "风筝港的追彗犬",
    jp: "凧の港の彗星猟犬",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. Its nose follows a trail of iron.",
    es: "Las alas de seda se agolpan en los amarres. Su olfato sigue un rastro de hierro.",
    de: "An den Pollern drängen sich Seidenflügel. Seine Nase folgt einer Spur von Eisen.",
    fr: "Des ailes de soie se pressent aux amarres. Son flair le guide sur une piste de fer.",
    zh: "系船桩旁挤满了丝绸羽翼。它循着铁腥味一路追踪。",
    jp: "係留杭には絹の翼がひしめく。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "generate-resource", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
