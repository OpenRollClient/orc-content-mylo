import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Eclipse Reader of Kitehaven",
    es: "Intérprete de eclipses de Puerto Cometa",
    de: "Finsternisdeuterin von Drachenhafen",
    fr: "Devineresse des éclipses de Port-aux-Cerfs-Volants",
    zh: "风筝港的蚀象占师",
    jp: "凧の港の蝕読み",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. She reads the future in the rim of light.",
    es: "Las alas de seda se agolpan en los amarres. Lee el porvenir en el borde de luz.",
    de: "An den Pollern drängen sich Seidenflügel. Sie liest die Zukunft im Lichtsaum.",
    fr: "Des ailes de soie se pressent aux amarres. Elle lit l’avenir dans le liseré de lumière.",
    zh: "系船桩旁挤满了丝绸羽翼。她从一圈微光中读出未来。",
    jp: "係留杭には絹の翼がひしめく。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
