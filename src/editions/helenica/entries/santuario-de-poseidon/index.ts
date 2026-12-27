import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "219",
  name: {
    en: "Santuario de Poseidon",
    es: "Santuario de Poseidon",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Santuario de Poseidón esté en juego, los jugadores no pueden declarar bloqueo.",
  flavorText:
    "Doce casas protegidas por feroces guerreros protegen el mundo marino.",
  rules: {
    restrictions: [
      {
        side: "any",
        flags: ["NoBlock"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1731,
    torSlug: "santuario-de-poseidon",
    catalogueName: "santuario de poseidon",
  },
} satisfies IMyloCardEntry;
