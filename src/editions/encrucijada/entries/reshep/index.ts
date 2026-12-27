import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "256",
  name: {
    en: "Reshep",
    es: "Reshep",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Reshep puede atacar cuando entra en juego. Mientras Reshep esté en juego, todos los Aliados que puedan atacar deben hacerlo.",
  flavorText:
    "Soy el caos y la violencia, el destructor de miles, amo de Siria y Nubia. Dueño de tus caminos, de tus sueños, de tu esperanzas y el consumidor de tu sangre.",
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        combatFlags: ["MustAttack"],
      },
    ],
    flags: ["AttackOnEntry"],
  },
  behavior: [],
  source: {
    recordId: 9243,
    torSlug: "reshep",
    catalogueName: "reshep",
  },
} satisfies IMyloCardEntry;
