import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Osorkhon el Grande",
    es: "Osorkhon el Grande",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block", "draw", "choose-mode-or-name"],
  abilityNotes: [
    "Ra #098. Unblockable. At your turn end while attacking, regroup this Ally, draw one, or pass.",
  ],
  abilityTextEs:
    "En la Fase Final, puedes agrupar a Osorkhon el Grande. Si tienes dos o más Aliados de raza Sacerdote en juego, Osorkhon el Grande es Imbloqueable.",
  flavorText:
    "Fui un general, ahora soy un monje, eso no significa que haya olvidado las artes de guerra. Aún puedo vencerte ocn los ojos cerrados.",
  rules: { flags: ["Unblockable"] },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "regroup",
              operations: [
                {
                  kind: "regroup-card",
                  amount: 1,
                  target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
                },
              ],
            },
            { label: "draw-1", operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }] },
            { label: "skip", operations: [] },
          ],
        },
      ],
      condition: { kind: "source-attacking" },
    },
  ],
  source: {
    recordId: 1780,
    torSlug: "osorkhon-el-grande",
    catalogueName: "osorkhon el grande",
  },
} satisfies IMyloCardEntry;
