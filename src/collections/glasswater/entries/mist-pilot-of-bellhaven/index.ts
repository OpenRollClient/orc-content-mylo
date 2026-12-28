import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Mist Pilot of Bellhaven",
    es: "Piloto de la bruma de Puertocampana",
    de: "Nebellotse von Glockenhafen",
    fr: "Pilote des brumes de Port-Carillon",
    zh: "鸣钟港的引雾人",
    jp: "鐘鳴り港の霧の水先人",
  },
  flavor: {
    en: "Sunken bells toll at dawn. The current sings the safest route.",
    es: "Las campanas sumergidas tañen al alba. La corriente canta la ruta más segura.",
    de: "Versunkene Glocken läuten im Morgengrauen. Die Strömung singt vom sichersten Weg.",
    fr: "Les cloches englouties sonnent à l’aube. Le courant chante la voie la plus sûre.",
    zh: "沉钟在黎明敲响。水流唱出最安全的航道。",
    jp: "沈んだ鐘が夜明けを告げる。流れが安全な航路を歌う。",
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
