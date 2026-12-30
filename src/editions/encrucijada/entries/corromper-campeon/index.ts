import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "312",
  name: {
    en: "Corromper Campeon",
    es: "Corromper Campeon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish", "draw", "choose-mode-or-name"],
  abilityNotes: ["Ra #261. Banish one Pharaoh on either side, then choose whether to draw."],
  abilityTextEs:
    "En respuesta a la declaración de ataque oponente, puedes tomar el Aliado de mayor fuerza oponente y barajarlo en el Mazo Castillo oponente.",
  flavorText:
    "Tu alma me pertenece campeón, ahora trabaja para mí. Soy el dios de la decepción, has llegado por tu propia voluntad a mi reino, nadie te ha obligado a rendirte.",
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
            lineage: "pharaoh",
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
    recordId: 9299,
    torSlug: "corromper_campeon",
    catalogueName: "corromper campeon",
  },
} satisfies IMyloCardEntry;
