import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "183",
  name: {
    en: "Galeb Duhr",
    es: "Galeb Duhr",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "protection"],
  abilityNotes: [
    "In response to destruction of your Gold, optionally shuffle Galeb Duhr into your Castle to save that Gold.",
  ],
  abilityTextEs:
    "En respuesta a que uno de tus oros sea destruido, puedes barajar a Galeb Duhr en tu mazo castillo para salvarlo.",
  flavorText:
    "Errantes y pacíficos, estos gigantes de piedra sólo pelearán para proteger a los Faerie mas débiles, ¡claro esto no incluye a los goblinoides!.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "shuffle-self-into-castle",
          amount: 1,
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Gold"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1459,
    torSlug: "galeb-duhr",
    catalogueName: "galeb duhr",
    unityArtworkId: 583,
  },
} satisfies IMyloCardEntry;
