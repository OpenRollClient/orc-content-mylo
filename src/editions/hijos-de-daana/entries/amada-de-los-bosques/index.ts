import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "113",
  name: {
    en: "Amada de los Bosques",
    es: "Amada de los Bosques",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Amada de los Bosques esté en juego, ambos jugadores podrán jugar hasta 2 Oros por turno.",
  flavorText:
    "Una belleza se esconde en el corazón del bosque, ¿a quién habrá dado su alma?.",
  rules: {
    playPermissions: [
      {
        side: "any",
        fromZones: ["Hand"],
        kindFlags: ["Gold"],
        extraGoldPlays: 1,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8970,
    torSlug: "amada_de_los_bosques",
    catalogueName: "amada de los bosques",
  },
} satisfies IMyloCardEntry;
