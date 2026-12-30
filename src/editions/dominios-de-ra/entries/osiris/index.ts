import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Osiris",
    es: "Osiris",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 6,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Osiris no puede ser declarado atacante. Mientras Osiris esté en juego, tu oponente no podrá descartar cartas de tu Mano.",
  flavorText:
    "Yo defenderé la luz, cuando sólo sombras ronden a la creación. Ni siquiera la muerte me detendrá, pues he descubierto el secreto de la inmortalidad.",
  rules: {
    flags: ["BlockOnly"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 2,
      alsoDuringCombat: 1,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "remove-attack-restriction",
              oncePerTurn: 1,
              condition: { kind: "during-vigil" },
              operations: [
                {
                  kind: "remove-flags",
                  amount: 1,
                  select: 1,
                  duration: "permanent",
                  cardFlags: ["BlockOnly"],
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["ExcludeSelf"],
                    lineage: "none",
                    kindFlags: ["Ally"],
                    unableToAttack: 1,
                  },
                },
              ],
            },
            {
              label: "reduce-force",
              oncePerTurn: 1,
              operations: [
                {
                  kind: "modify-turn-force",
                  amount: -1,
                  select: 1,
                  maxCount: 1,
                  duration: "turn",
                  target: {
                    side: "any",
                    area: "single",
                    flags: [],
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
    recordId: 1751,
    torSlug: "osiris",
    catalogueName: "osiris",
  },
} satisfies IMyloCardEntry;
