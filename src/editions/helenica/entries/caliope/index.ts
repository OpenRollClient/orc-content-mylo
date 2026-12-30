import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Muse Calliope",
    es: "Musa Calíope",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [
    "Racial Olympians. Each friendly Gold entry and each other Muse entering or leaving mills one opposing Castle card.",
  ],
  abilityTextEs:
    "Si juegas Calíope en tu primer turno, tu oponente no podrá jugar habilidades que afecten a tus oros por el resto del juego.",
  flavorText: "Amor de mi alma, tus canciones guían mi fría vida.",
  rules: { cardNameKey: "musa-caliope" },
  behavior: [
    {
      trigger: "other-enters",
      goldCost: 0,
      triggerFilter: { side: "own", kindFlags: ["Gold"] },
      operations: [{ kind: "mill-opponent", amount: 1 }],
    },
    {
      trigger: "other-enters",
      goldCost: 0,
      triggerFilter: { side: "any", nameWord: "musa", alternateNameWord: "musas" },
      operations: [{ kind: "mill-opponent", amount: 1 }],
    },
    {
      trigger: "other-leaves",
      goldCost: 0,
      triggerFilter: { side: "any", nameWord: "musa", alternateNameWord: "musas" },
      operations: [{ kind: "mill-opponent", amount: 1 }],
    },
  ],
  source: {
    recordId: 1632,
    torSlug: "caliope",
    catalogueName: "caliope",
  },
} satisfies IMyloCardEntry;
