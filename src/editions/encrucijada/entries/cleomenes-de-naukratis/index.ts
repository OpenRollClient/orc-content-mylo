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
  abilityFamilies: [
    "protection",
    "attack-or-block",
    "choose-mode-or-name",
    "destroy",
    "move-or-reorder",
  ],
  abilityNotes: [
    "Ra #125. Uncounterable. Attack immediately. Each turn end return to hand or destroy another friendly Ally.",
  ],
  abilityTextEs:
    "Puede atacar el turno en que entra en juego. En la Fase Final debes subir Cleomenes de Naukratis a tu Mano.",
  flavorText:
    "Un general Macedonio protegerá el reino, nada de Egipto ha de caeren manos del enemigo. Atrás han quedado las calles de Arenas, ahora su camino será egipcio, en la sangre, en el alma, en el acero.",
  rules: { flags: ["AttackOnEntry"], protectionFlags: ["CannotBeCountered"] },
  behavior: [
    {
      trigger: "each-end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "return-to-hand",
              operations: [
                {
                  kind: "move-card",
                  amount: 1,
                  target: { side: "own", area: "single", flags: ["SelfOnly"], lineage: "none" },
                  fromZones: ["InPlay"],
                  toZone: "hand",
                },
              ],
            },
            {
              label: "destroy",
              operations: [
                {
                  kind: "destroy",
                  amount: 1,
                  select: 1,
                  asCost: 1,
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["ExcludeSelf"],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                },
              ],
            },
          ],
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
