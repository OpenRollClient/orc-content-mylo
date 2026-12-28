import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "243",
  name: {
    en: "Dario el Grande",
    es: "Dario el Grande",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 2,
  force: 3,
  printedKeywords: ["Unblockable", "Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Imbloqueable. Puede atacar el turno que entra en juego. En la Fase Final debes subir Darío el Grande a tu Mano.",
  flavorText:
    "Dario lll, hijo de Persia, enemigo del pueblo, amigo del acero, hermano de los caballos, asesino de griegos y egipcios por igual. Sólo un hombre ha de hacerte frente, el gran Alejandro Magno.",
  rules: {
    flags: ["Unblockable", "AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 9230,
    torSlug: "dario_el_grande",
    catalogueName: "dario el grande",
  },
} satisfies IMyloCardEntry;
