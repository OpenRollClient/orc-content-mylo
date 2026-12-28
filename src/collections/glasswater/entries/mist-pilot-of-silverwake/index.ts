import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Mist Pilot of Silverwake",
    es: "Piloto de la bruma de Surcoplata",
    de: "Nebellotse von Silberwasser",
    fr: "Pilote des brumes de Sillage-d’Argent",
    zh: "银波湾的引雾人",
    jp: "銀波の入江の霧の水先人",
  },
  flavor: {
    en: "Oars write silver across the dark. The current sings the safest route.",
    es: "Los remos trazan plata en la oscuridad. La corriente canta la ruta más segura.",
    de: "Ruder zeichnen Silber ins Dunkel. Die Strömung singt vom sichersten Weg.",
    fr: "Les rames tracent des traits d’argent dans le noir. Le courant chante la voie la plus sûre.",
    zh: "船桨在夜色里划出银痕。水流唱出最安全的航道。",
    jp: "櫂が闇に銀の筋を引く。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 1,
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
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
