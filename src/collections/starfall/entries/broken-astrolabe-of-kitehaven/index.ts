import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Broken Astrolabe of Kitehaven",
    es: "Astrolabio roto de Puerto Cometa",
    de: "Zerbrochenes Astrolabium von Drachenhafen",
    fr: "Astrolabe brisé de Port-aux-Cerfs-Volants",
    zh: "风筝港的破碎星盘",
    jp: "凧の港の壊れた星盤",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. One ring still turns by itself.",
    es: "Las alas de seda se agolpan en los amarres. Un anillo todavía gira solo.",
    de: "An den Pollern drängen sich Seidenflügel. Ein Ring dreht sich noch von selbst.",
    fr: "Des ailes de soie se pressent aux amarres. Un anneau tourne encore tout seul.",
    zh: "系船桩旁挤满了丝绸羽翼。仍有一圈铜环自行转动。",
    jp: "係留杭には絹の翼がひしめく。一つの環だけが今もひとりでに回る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
