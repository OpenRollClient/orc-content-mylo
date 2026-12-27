import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Bola de Energia",
    es: "Bola de Energia",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la declaración de un ataque oponente, destruye todos los Aliados atacantes. Carta única.",
  flavorText:
    "¿Qué no tengo el poder para detener un ejército? ¡Gracias a la Tierra tengo el poder de rostizar una legión!.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8913,
    torSlug: "bola_de_energia",
    catalogueName: "bola de energia",
  },
} satisfies IMyloCardEntry;
