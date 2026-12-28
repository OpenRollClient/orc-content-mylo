import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Mist Pilot of Siltgarden",
    es: "Piloto de la bruma de Jardín del Limo",
    de: "Nebellotse von Schlickgarten",
    fr: "Pilote des brumes de Jardin de Vase",
    zh: "淤泥园的引雾人",
    jp: "泥の庭の霧の水先人",
  },
  flavor: {
    en: "White lilies mark the buried streets. The current sings the safest route.",
    es: "Los lirios blancos señalan las calles sepultadas. La corriente canta la ruta más segura.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Die Strömung singt vom sichersten Weg.",
    fr: "Des lys blancs dessinent les rues ensevelies. Le courant chante la voie la plus sûre.",
    zh: "白百合勾出深埋的街巷。水流唱出最安全的航道。",
    jp: "白百合が埋もれた道を縁取る。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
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
