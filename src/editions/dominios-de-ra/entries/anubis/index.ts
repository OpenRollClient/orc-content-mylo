import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Anubis",
    es: "Anubis",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["destroy", "cancel-or-suppress"],
  abilityNotes: ["Destroy this Ally to strip a rival Ally of its abilities before destroying it."],
  abilityTextEs:
    "Puedes destruir a Anubis para elegir un Aliado oponente. Ese Aliado pierde su habilidad y es destruido.",
  flavorText:
    "Toma mi mano, entremos juntos a la tierra de la muerte, tu vida ha de ser pesada en la balanza eterna. Mi reino se encuentra justo aquí, entre la luz eterna y la oscuridad final.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      alsoDuringCombat: 1,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          asCost: 1,
          target: { side: "own", area: "all", flags: ["SelfOnly"], lineage: "none" },
        },
        {
          kind: "suppress-abilities",
          select: 1,
          amount: 1,
          requireDestroyed: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
        {
          kind: "destroy",
          amount: 1,
          binding: "selection",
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
    recordId: 1756,
    torSlug: "anubis",
    catalogueName: "anubis",
  },
} satisfies IMyloCardEntry;
