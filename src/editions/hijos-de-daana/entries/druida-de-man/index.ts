import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Druida de Man",
    es: "Druida de Man",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 1,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "banish"],
  abilityNotes: [
    "Daana Anniversary. Block only. Exile from the Graveyard to stop one rival Ally from dealing combat damage to your Castle this turn.",
  ],
  abilityTextEs:
    "En respuesta a pasar daño a tu Mazo Castillo, puedes destruir Druida de Man para reducir el daño a 0.",
  flavorText:
    "Proteger la isla sagrada es su misión, aunque para esto tenga que destruir su alma y su cuerpo.",
  rules: { flags: ["BlockOnly"] },
  behavior: [
    {
      trigger: "while-in-graveyard",
      goldCost: 0,
      alsoDuringCombat: 1,
      activationCosts: [{ kind: "banish-self", amount: 1, zones: ["Graveyard"] }],
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          duration: "turn",
          preventAttackDamage: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8959,
    torSlug: "druida_de_man",
    catalogueName: "druida de man",
  },
} satisfies IMyloCardEntry;
