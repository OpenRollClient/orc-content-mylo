import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Poseidon",
    es: "Poseidon",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar a Poseidón atacante, debes elegir que Poseidón sea imbloqueable o que sea bloqueado por un Aliado oponente a tu elección.",
  flavorText:
    "El señor del mar es también un dios de temer, sigue sus designios o paga.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "unblockable",
              operations: [
                {
                  kind: "grant-flags",
                  amount: 1,
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["SelfOnly"],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  cardFlags: ["Unblockable"],
                  duration: "combat",
                },
              ],
            },
            {
              label: "force-block",
              operations: [
                {
                  kind: "force-block",
                  amount: 1,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: [],
                    lineage: "none",
                    kindFlags: ["Ally"],
                    zones: ["Defense"],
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
    recordId: 1518,
    torSlug: "poseidon",
    catalogueName: "poseidon",
  },
} satisfies IMyloCardEntry;
