import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Anpu",
    es: "Anpu",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 3 Oros para que un Aliado oponente no pueda ser declarado atacante el próximo turno.",
  flavorText:
    "Mi nombre, es el nombre de Anubis, mi alma está completamente entregada al gran señor. Soy su oscuro seguidor, caminar por las sombras es encontrar el remedio contra el mal.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "until-next-turn",
          protectionFlags: ["CannotAttack"],
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1853,
    torSlug: "anpu",
    catalogueName: "anpu",
  },
} satisfies IMyloCardEntry;
