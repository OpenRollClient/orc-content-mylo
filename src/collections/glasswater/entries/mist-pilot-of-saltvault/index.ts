import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Mist Pilot of Saltvault",
    es: "Piloto de la bruma de Bóvedasal",
    de: "Nebellotse von Salzgewölbe",
    fr: "Pilote des brumes de Voûte-Saline",
    zh: "盐窖的引雾人",
    jp: "塩の蔵の霧の水先人",
  },
  flavor: {
    en: "Names bloom in salt on the walls. The current sings the safest route.",
    es: "Brotan nombres de sal en los muros. La corriente canta la ruta más segura.",
    de: "An den Wänden blühen Namen aus Salz. Die Strömung singt vom sichersten Weg.",
    fr: "Des noms de sel fleurissent sur les murs. Le courant chante la voie la plus sûre.",
    zh: "盐花在墙上结成一个个名字。水流唱出最安全的航道。",
    jp: "壁に塩が浮き、人の名を描く。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
