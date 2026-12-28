import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Night Heron of Brassfall",
    es: "Garza nocturna de Salto de Latón",
    de: "Nachtreiher von Messingfall",
    fr: "Héron nocturne de Chute-de-Laiton",
    zh: "黄铜瀑的夜鹭",
    jp: "真鍮の滝の夜鷺",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. It fishes for stars in still pools.",
    es: "Engranajes rotos atascan la cascada. Pesca estrellas en aguas quietas.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Er fischt in stillen Teichen nach Sternen.",
    fr: "Des rouages brisés obstruent la cascade. Il pêche des étoiles dans les eaux calmes.",
    zh: "破碎的齿轮堵住了瀑布。它在静水中捞取星辰。",
    jp: "壊れた歯車が滝の流れをせき止める。静かな池で星をすくう。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
