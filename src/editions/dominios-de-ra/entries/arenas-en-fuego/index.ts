import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Arenas en Fuego",
    es: "Arenas en Fuego",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respueta a un ataque oponente, puedes botar hasta 3 cartas de tu Mazo Castillo. Por cada carta que botes, tu oponente debe botar 2. Por este turno, tus Aliados no pueden ser declarados bloqueadores.",
  flavorText:
    "El desierto está vivo, si le hablas sutilmente, hará lo que le pides. Sólo debes saber que siempre pide algo a cambio.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "mill-0",
              operations: [],
            },
            {
              label: "mill-1",
              operations: [
                {
                  kind: "mill-self",
                  amount: 1,
                },
                {
                  kind: "mill-opponent",
                  amount: 2,
                },
              ],
            },
            {
              label: "mill-2",
              operations: [
                {
                  kind: "mill-self",
                  amount: 2,
                },
                {
                  kind: "mill-opponent",
                  amount: 4,
                },
              ],
            },
            {
              label: "mill-3",
              operations: [
                {
                  kind: "mill-self",
                  amount: 3,
                },
                {
                  kind: "mill-opponent",
                  amount: 6,
                },
              ],
            },
          ],
        },
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          restrictionFlags: ["NoBlock"],
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 1792,
    torSlug: "arenas-en-fuego",
    catalogueName: "arenas en fuego",
  },
} satisfies IMyloCardEntry;
