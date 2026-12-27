import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Caligula",
    es: "Caligula",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 5,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El turno que Calígula entra en juego todas las cartas en juego se consideran aliados de fuerza 1 de habilidad Indestructible. Éstos deben atacar o bloquear. En la Fase Final, todas las cartas vuelven a su posición anterior.",
  flavorText:
    "Nombro a su caballo Senador, ¿un acto de locura? ¿un acto de desprecio?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          newKind: "ally",
          target: {
            side: "any",
            area: "all",
            flags: [],
            lineage: "none",
            zones: ["AllPlay"],
          },
          dynamicAmount: "fixed",
          duration: "turn",
          restoreZone: 1,
          cardFlags: ["Indestructible", "AttackOnEntry"],
          combatFlags: ["MustAttack", "MustBlock"],
        },
      ],
    },
  ],
  source: {
    recordId: 8803,
    torSlug: "caligula",
    catalogueName: "caligula",
  },
} satisfies IMyloCardEntry;
