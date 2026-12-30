import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "260",
  name: {
    en: "Despertar",
    es: "Despertar",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "look-or-reveal", "discard", "draw"],
  abilityNotes: [
    "Daana Relatos. Discard a Talisman from the rival hand. If they choose to draw one, draw two.",
  ],
  abilityTextEs:
    "Descarta un Talismán para mirar la Mano de tu Oponente y descartarle todos los Talismanes que tenga.",
  flavorText:
    "Los ojos del mal se han abierto, ahora tienen hambre de poder, mañana tendrán hambre de ti.",
  rules: { flags: ["Unique"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          fromZones: ["Hand"],
          target: { side: "opposing", area: "all", lineage: "none", flags: [] },
        },
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Talisman"],
            revealedOnly: 1,
          },
        },
        {
          kind: "choose-mode",
          amount: 1,
          opponentChooses: 1,
          modes: [
            { label: "decline", operations: [] },
            {
              label: "draw",
              operations: [
                {
                  kind: "draw",
                  amount: 1,
                  target: { side: "opposing", area: "all", flags: [], lineage: "none" },
                },
                { kind: "draw", amount: 2 },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 9117,
    torSlug: "despertar",
    catalogueName: "despertar",
  },
} satisfies IMyloCardEntry;
