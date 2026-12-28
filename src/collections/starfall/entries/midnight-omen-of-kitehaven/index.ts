import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Midnight Omen of Kitehaven",
    es: "Presagio de medianoche de Puerto Cometa",
    de: "Mitternachtsomen von Drachenhafen",
    fr: "Présage de minuit de Port-aux-Cerfs-Volants",
    zh: "风筝港的午夜预兆",
    jp: "凧の港の真夜中の予兆",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. Three bells ring beneath the earth.",
    es: "Las alas de seda se agolpan en los amarres. Tres campanas suenan bajo tierra.",
    de: "An den Pollern drängen sich Seidenflügel. Drei Glocken läuten unter der Erde.",
    fr: "Des ailes de soie se pressent aux amarres. Trois cloches sonnent sous terre.",
    zh: "系船桩旁挤满了丝绸羽翼。地下响起三口钟的鸣声。",
    jp: "係留杭には絹の翼がひしめく。地の底で三つの鐘が鳴る。",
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
          amount: 2,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
