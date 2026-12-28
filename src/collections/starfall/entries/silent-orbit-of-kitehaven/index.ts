import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Silent Orbit of Kitehaven",
    es: "Órbita silenciosa de Puerto Cometa",
    de: "Stille Umlaufbahn von Drachenhafen",
    fr: "Orbite silencieuse de Port-aux-Cerfs-Volants",
    zh: "风筝港的寂静星轨",
    jp: "凧の港の静寂の軌道",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. A black moon crosses the clock face.",
    es: "Las alas de seda se agolpan en los amarres. Una luna negra cruza la esfera del reloj.",
    de: "An den Pollern drängen sich Seidenflügel. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "Des ailes de soie se pressent aux amarres. Une lune noire traverse le cadran.",
    zh: "系船桩旁挤满了丝绸羽翼。一轮黑月掠过钟面。",
    jp: "係留杭には絹の翼がひしめく。黒い月が時計の文字盤を横切る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 4,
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
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: [
    "mill",
    "draw",
    "damage-or-reflection",
    "generate-resource",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
