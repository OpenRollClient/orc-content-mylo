import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "239",
  name: {
    en: "Dewi",
    es: "Dewi",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, escoge entre Raza Sombra o Raza Dragón. Todos los Aliados en juego se consideran de esa Raza.",
  flavorText:
    "El héroe protector de Gales, ha dominado a cada sombra de este mundo y ha domesticado a cada dragón de este cielo. Miles de poemas se han escrito en su nombre, hoy nadie se atreve a cruzar su camino sin bajar la mirada.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          modes: [
            {
              label: "Sombra",
              operations: [
                {
                  kind: "change-kind-or-lineage",
                  amount: 0,
                  target: {
                    side: "any",
                    area: "all",
                    lineage: "none",
                    flags: [],
                  },
                  duration: "turn",
                  newLineage: "shadow",
                },
              ],
            },
            {
              label: "Dragón",
              operations: [
                {
                  kind: "change-kind-or-lineage",
                  amount: 0,
                  target: {
                    side: "any",
                    area: "all",
                    lineage: "none",
                    flags: [],
                  },
                  duration: "turn",
                  newLineage: "dragon",
                },
              ],
            },
          ],
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 9096,
    torSlug: "dewi",
    catalogueName: "dewi",
  },
} satisfies IMyloCardEntry;
