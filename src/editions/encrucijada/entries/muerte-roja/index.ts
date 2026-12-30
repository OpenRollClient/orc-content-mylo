import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "304",
  name: {
    en: "Muerte Roja",
    es: "Muerte Roja",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish", "draw", "choose-mode-or-name"],
  abilityNotes: ["Ra #253. Banish one Eternal on either side, then choose whether to draw."],
  abilityTextEs: "Todos los Aliados declarados atacantes pierden su habilidad hasta la Fase Final.",
  flavorText:
    "Levántate y obedece dama de la muerte, destruye a mis enemigos, protege a mi Faraón.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "eternal",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "skip-draw", operations: [] },
            { label: "draw-1", operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }] },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 9291,
    torSlug: "muerte_roja",
    catalogueName: "muerte roja",
  },
} satisfies IMyloCardEntry;
