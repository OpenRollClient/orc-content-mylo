import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Borrowed Dawn of Kitehaven",
    es: "Alba prestada de Puerto Cometa",
    de: "Geliehener Morgen von Drachenhafen",
    fr: "Aube empruntée de Port-aux-Cerfs-Volants",
    zh: "风筝港的借来的黎明",
    jp: "凧の港の借りた夜明け",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. The east brightens a second time.",
    es: "Las alas de seda se agolpan en los amarres. El este se ilumina por segunda vez.",
    de: "An den Pollern drängen sich Seidenflügel. Im Osten wird es zum zweiten Mal hell.",
    fr: "Des ailes de soie se pressent aux amarres. L’est s’éclaire une seconde fois.",
    zh: "系船桩旁挤满了丝绸羽翼。东方第二次亮了起来。",
    jp: "係留杭には絹の翼がひしめく。東の空が二度目の光に染まる。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
