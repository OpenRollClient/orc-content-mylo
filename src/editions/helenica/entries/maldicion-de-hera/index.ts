import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Maldicion de Hera",
    es: "Maldicion de Hera",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Hasta el final del turno, puedes modificar la fuerza de un Aliado oponente entre 0 y 10.",
  flavorText:
    "No puedes jugar con una diosa, si ella quiere destruirte, tus días estan contados.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "0",
              operations: [
                {
                  kind: "set-force",
                  amount: 0,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "1",
              operations: [
                {
                  kind: "set-force",
                  amount: 1,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "2",
              operations: [
                {
                  kind: "set-force",
                  amount: 2,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "3",
              operations: [
                {
                  kind: "set-force",
                  amount: 3,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "4",
              operations: [
                {
                  kind: "set-force",
                  amount: 4,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "5",
              operations: [
                {
                  kind: "set-force",
                  amount: 5,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "6",
              operations: [
                {
                  kind: "set-force",
                  amount: 6,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "7",
              operations: [
                {
                  kind: "set-force",
                  amount: 7,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "8",
              operations: [
                {
                  kind: "set-force",
                  amount: 8,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "9",
              operations: [
                {
                  kind: "set-force",
                  amount: 9,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
            {
              label: "10",
              operations: [
                {
                  kind: "set-force",
                  amount: 10,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  duration: "turn",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1554,
    torSlug: "maldicion-de-hera",
    catalogueName: "maldicion de hera",
  },
} satisfies IMyloCardEntry;
