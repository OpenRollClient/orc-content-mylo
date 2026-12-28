import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Sky Raider of Kitehaven",
    es: "Saqueador del cielo de Puerto Cometa",
    de: "Himmelsräuber von Drachenhafen",
    fr: "Pillard du ciel de Port-aux-Cerfs-Volants",
    zh: "风筝港的空中掠夺者",
    jp: "凧の港の空賊",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. His sail bears a stolen constellation.",
    es: "Las alas de seda se agolpan en los amarres. Su vela lleva una constelación robada.",
    de: "An den Pollern drängen sich Seidenflügel. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Des ailes de soie se pressent aux amarres. Une constellation volée orne sa voile.",
    zh: "系船桩旁挤满了丝绸羽翼。他的帆上印着偷来的星座。",
    jp: "係留杭には絹の翼がひしめく。帆には盗んだ星座が描かれている。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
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
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
