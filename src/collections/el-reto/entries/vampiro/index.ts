import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Vampiro",
    es: "Vampiro",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [
    "choose-mode-or-name",
    "resource-cost",
    "mill",
    "modify-force",
  ],
  abilityNotes: [
    "In Mythos, activate once per turn and choose one to five cards to mill as a cost. Only affordable choices are offered. Each card paid gives this ally one permanent Force.",
  ],
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "1",
              cost: {
                kind: "mill-self",
                amount: 1,
              },
              operations: [
                {
                  kind: "increase-own-force",
                  amount: 1,
                  duration: "permanent",
                },
              ],
            },
            {
              label: "2",
              cost: {
                kind: "mill-self",
                amount: 2,
              },
              operations: [
                {
                  kind: "increase-own-force",
                  amount: 2,
                  duration: "permanent",
                },
              ],
            },
            {
              label: "3",
              cost: {
                kind: "mill-self",
                amount: 3,
              },
              operations: [
                {
                  kind: "increase-own-force",
                  amount: 3,
                  duration: "permanent",
                },
              ],
            },
            {
              label: "4",
              cost: {
                kind: "mill-self",
                amount: 4,
              },
              operations: [
                {
                  kind: "increase-own-force",
                  amount: 4,
                  duration: "permanent",
                },
              ],
            },
            {
              label: "5",
              cost: {
                kind: "mill-self",
                amount: 5,
              },
              operations: [
                {
                  kind: "increase-own-force",
                  amount: 5,
                  duration: "permanent",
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
    legacyId: "vampiro_el_reto",
    catalogueName: "VAMPIRO",
  },
} satisfies IMyloLocalCardEntry;
