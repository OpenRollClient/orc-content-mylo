import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "128",
  name: {
    en: "Paz Entre Hermanos",
    es: "Paz Entre Hermanos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["protection"],
  abilityNotes: [
    "Daana Anniversary. Respond to an enemy attack to prevent Castle combat damage on both sides for this turn and the next.",
  ],
  abilityTextEs: "En respuesta a un ataque oponente, juega Paz Entre Hermanos para cancelarlo.",
  flavorText:
    "Ty y yo tenenos las mismas manos, bebemos de las mismas aguas y soñamos con los mismos dioses, no volveremos a cruzar espadas.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["attack-declaration"],
      triggerFilter: { side: "opposing" },
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          duration: "until-next-turn",
          preventKind: "combat-damage",
          target: { side: "any", area: "all", flags: [], lineage: "none" },
        },
      ],
    },
  ],
  source: {
    recordId: 8985,
    torSlug: "paz_entre_hermanos",
    catalogueName: "paz entre hermanos",
  },
} satisfies IMyloCardEntry;
