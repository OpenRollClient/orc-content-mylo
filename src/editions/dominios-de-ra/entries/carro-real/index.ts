import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Carro Real",
    es: "Carro Real",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Carro Real gana 2 a la fuerza. Si el portador es un Aliado de raza Faraón, gana 2 a la fuerza y es Imbloqueable.",
  flavorText:
    "Corre junto al viento, cazaré al león y al enemigo con la misma fiereza del rayo ¡Soy Tutmosis, rey de todo lo que se mueve!.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
      {
        condition: "bearer-lineage",
        amount: 2,
        lineage: "pharaoh",
        flags: ["GrantsUnblockable"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1812,
    torSlug: "carro-real",
    catalogueName: "carro real",
  },
} satisfies IMyloCardEntry;
