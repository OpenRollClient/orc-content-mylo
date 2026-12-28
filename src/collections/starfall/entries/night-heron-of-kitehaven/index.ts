import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Night Heron of Kitehaven",
    es: "Garza nocturna de Puerto Cometa",
    de: "Nachtreiher von Drachenhafen",
    fr: "Héron nocturne de Port-aux-Cerfs-Volants",
    zh: "风筝港的夜鹭",
    jp: "凧の港の夜鷺",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. It fishes for stars in still pools.",
    es: "Las alas de seda se agolpan en los amarres. Pesca estrellas en aguas quietas.",
    de: "An den Pollern drängen sich Seidenflügel. Er fischt in stillen Teichen nach Sternen.",
    fr: "Des ailes de soie se pressent aux amarres. Il pêche des étoiles dans les eaux calmes.",
    zh: "系船桩旁挤满了丝绸羽翼。它在静水中捞取星辰。",
    jp: "係留杭には絹の翼がひしめく。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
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
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
