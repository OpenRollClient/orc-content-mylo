import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Ruin Diver of Kitehaven",
    es: "Buceadora de ruinas de Puerto Cometa",
    de: "Ruinentaucherin von Drachenhafen",
    fr: "Plongeuse des ruines de Port-aux-Cerfs-Volants",
    zh: "风筝港的遗迹潜探者",
    jp: "凧の港の遺跡潜り",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. Her lamp burns even in the drowned archive.",
    es: "Las alas de seda se agolpan en los amarres. Su lámpara arde incluso en el archivo sumergido.",
    de: "An den Pollern drängen sich Seidenflügel. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Des ailes de soie se pressent aux amarres. Sa lampe brûle même dans les archives englouties.",
    zh: "系船桩旁挤满了丝绸羽翼。她的灯在水下档案馆里依旧燃烧。",
    jp: "係留杭には絹の翼がひしめく。水没した書庫でも彼女の灯は消えない。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
  abilityFamilies: ["draw", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
