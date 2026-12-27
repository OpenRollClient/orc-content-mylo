import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Cursed Totem",
    es: "Tótem Maldito",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "temporary-control", "move-or-reorder"],
  abilityNotes: [
    "Once per turn when the opponent attacks, optionally use an opposing defense-line Ally to block that attack.",
    "If it survives, return it to the opposing defense line at turn end.",
  ],
  abilityTextEs:
    "En respuesta a un ataque oponente y sólo una vez por turno, puedes elegir un Aliado en su línea de defensa para bloquear su ataque. Si no es destruido, al final del turno devuélvelo a la línea de defensa del oponente.",
  flavorText: "Dioses malignos ríen en lo profundo de los bosques del Oeste.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresDefending"],
            zones: ["Defense"],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Defense"],
            kindFlags: ["Ally"],
          },
          duration: "combat",
          combatFlags: ["MustBlock"],
        },
      ],
      usesPerTurn: 1,
      responseTriggers: ["attack-declaration"],
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1337,
    torSlug: "totem-maldito",
    catalogueName: "totem maldito",
    unityArtworkId: 461,
  },
} satisfies IMyloCardEntry;
