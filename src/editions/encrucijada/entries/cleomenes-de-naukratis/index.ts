import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "239",
  name: {
    en: "Cleomenes de Naukratis",
    es: "Cleomenes de Naukratis",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 4,
  force: 6,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puede atacar el turno en que entra en juego. En la Fase Final debes subir Cleomenes de Naukratis a tu Mano.",
  flavorText:
    "Un general Macedonio protegerá el reino, nada de Egipto ha de caeren manos del enemigo. Atrás han quedado las calles de Arenas, ahora su camino será egipcio, en la sangre, en el alma, en el acero.",
  rules: {
    flags: ["AttackOnEntry"],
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
    recordId: 9226,
    torSlug: "cleomenes_de_naukratis",
    catalogueName: "cleomenes de naukratis",
  },
} satisfies IMyloCardEntry;
