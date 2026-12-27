import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Demonio de Piedra",
    es: "Demonio de Piedra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a tu Declaración de Bloqueo, juega Demonio de Piedra para que todos los Aliados oponentes declarados atacantes pierdan su Habilidad y 1 a la fuerza hasta la Fase Final.",
  flavorText:
    "Creado por el poderoso Seth. Castigará con la fuerza del rayo y la ira del fuego. Has cometido el peor de los pecados: Soñar.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "turn",
        },
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1807,
    torSlug: "demonio-de-piedra",
    catalogueName: "demonio de piedra",
  },
} satisfies IMyloCardEntry;
