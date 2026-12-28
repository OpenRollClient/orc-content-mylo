import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "Mist Pilot of Tideglass",
    es: "Piloto de la bruma de Mareavidrio",
    de: "Nebellotse von Flutglas",
    fr: "Pilote des brumes de Verremarée",
    zh: "潮镜台的引雾人",
    jp: "潮鏡台の霧の水先人",
  },
  flavor: {
    en: "Each tide uncovers another mirror. The current sings the safest route.",
    es: "Cada marea descubre otro espejo. La corriente canta la ruta más segura.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Die Strömung singt vom sichersten Weg.",
    fr: "Chaque marée découvre un autre miroir. Le courant chante la voie la plus sûre.",
    zh: "每次潮来，又有一面镜子显露。水流唱出最安全的航道。",
    jp: "潮が動くたび、また一枚の鏡が現れる。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
