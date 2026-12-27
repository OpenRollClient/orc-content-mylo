import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Piedra de Maldicion",
    es: "Piedra de Maldicion",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la Fase de Vigilia oponente, juega Piedra de Maldición para que tu oponente deba declarar atacante un Aliado a tu elección.",
  flavorText:
    "El poeta recita su cruel burla, esta piedra abre el corazón de la víctima y lo deja listo para tu ponzoña.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          combatFlags: ["MustAttack"],
          duration: "turn",
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
      responseTriggers: ["vigil-phase"],
      triggerFilter: {
        side: "opposing",
      },
    },
  ],
  source: {
    recordId: 8975,
    torSlug: "piedra_de_maldicion",
    catalogueName: "piedra de maldicion",
  },
} satisfies IMyloCardEntry;
