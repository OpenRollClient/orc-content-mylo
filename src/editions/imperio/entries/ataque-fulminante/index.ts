import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Ataque Fulminante",
    es: "Ataque Fulminante",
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
    "Nombra una Raza de Aliado. Todos los Aliados en juego, de esa Raza, deben ser barajados en su Mazo Castillo.",
  flavorText: "¿Enemigo? Roma no dejará ninguno atrás.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-lineage",
        },
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["MatchChosenLineage"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 8847,
    torSlug: "ataque_fulminante",
    catalogueName: "ataque fulminante",
  },
} satisfies IMyloCardEntry;
