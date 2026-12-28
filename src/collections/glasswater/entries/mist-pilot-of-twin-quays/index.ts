import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Mist Pilot of Twin Quays",
    es: "Piloto de la bruma de Muelles Gemelos",
    de: "Nebellotse von Zwillingskai",
    fr: "Pilote des brumes de Quai-Jumeau",
    zh: "双栈埠的引雾人",
    jp: "双子波止場の霧の水先人",
  },
  flavor: {
    en: "Only one quay casts a shadow. The current sings the safest route.",
    es: "Solo un muelle proyecta sombra. La corriente canta la ruta más segura.",
    de: "Nur ein Kai wirft einen Schatten. Die Strömung singt vom sichersten Weg.",
    fr: "Un seul quai projette une ombre. Le courant chante la voie la plus sûre.",
    zh: "只有一座码头投下影子。水流唱出最安全的航道。",
    jp: "影があるのは片方の岸壁だけだ。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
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
