import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Lens Grinder of Kitehaven",
    es: "Pulidora de lentes de Puerto Cometa",
    de: "Linsenschleiferin von Drachenhafen",
    fr: "Polisseuse de lentilles de Port-aux-Cerfs-Volants",
    zh: "风筝港的磨镜师",
    jp: "凧の港のレンズ磨き職人",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. She polishes glass with powdered stardust.",
    es: "Las alas de seda se agolpan en los amarres. Pule el vidrio con polvo de estrellas.",
    de: "An den Pollern drängen sich Seidenflügel. Sie poliert Glas mit Sternenstaub.",
    fr: "Des ailes de soie se pressent aux amarres. Elle polit le verre à la poussière d’étoiles.",
    zh: "系船桩旁挤满了丝绸羽翼。她用星尘打磨玻璃。",
    jp: "係留杭には絹の翼がひしめく。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
