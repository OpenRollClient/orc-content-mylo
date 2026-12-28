import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Star Cartographer of Kitehaven",
    es: "Cartógrafo estelar de Puerto Cometa",
    de: "Sternenkartograf von Drachenhafen",
    fr: "Cartographe stellaire de Port-aux-Cerfs-Volants",
    zh: "风筝港的星图绘师",
    jp: "凧の港の星図師",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. He leaves a blank for the missing sun.",
    es: "Las alas de seda se agolpan en los amarres. Deja un espacio para el sol perdido.",
    de: "An den Pollern drängen sich Seidenflügel. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Des ailes de soie se pressent aux amarres. Il laisse un blanc pour le soleil disparu.",
    zh: "系船桩旁挤满了丝绸羽翼。他为失踪的太阳留了一块空白。",
    jp: "係留杭には絹の翼がひしめく。消えた太陽のために余白を残す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["draw", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "titan",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
