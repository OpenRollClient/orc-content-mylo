import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Eclipse Reader of Brassfall",
    es: "Intérprete de eclipses de Salto de Latón",
    de: "Finsternisdeuterin von Messingfall",
    fr: "Devineresse des éclipses de Chute-de-Laiton",
    zh: "黄铜瀑的蚀象占师",
    jp: "真鍮の滝の蝕読み",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. She reads the future in the rim of light.",
    es: "Engranajes rotos atascan la cascada. Lee el porvenir en el borde de luz.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Sie liest die Zukunft im Lichtsaum.",
    fr: "Des rouages brisés obstruent la cascade. Elle lit l’avenir dans le liseré de lumière.",
    zh: "破碎的齿轮堵住了瀑布。她从一圈微光中读出未来。",
    jp: "壊れた歯車が滝の流れをせき止める。光の縁から未来を読み取る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
