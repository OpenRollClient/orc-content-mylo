import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Ojos de Serpiente",
    es: "Ojos de Serpiente",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish", "attack-or-block", "choose-mode-or-name"],
  abilityNotes: [
    "Relatos de Dominios de Ra. Banish on play. Prevent one opposing Ally from attacking or blocking permanently.",
  ],
  abilityTextEs:
    "Juega Ojos de Serpiente para que un Tótem oponente pierda su Habilidad por el resto del juego.",
  flavorText:
    "La visión de Seth inunda a sus sacerdotes y sus obras. La oscuridad dominaría los templos del desierto.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      banishOnPlay: 1,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "no-attack",
              operations: [
                {
                  kind: "grant-flags",
                  amount: 1,
                  duration: "permanent",
                  protectionFlags: ["CannotAttack"],
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    lineage: "none",
                    flags: [],
                    kindFlags: ["Ally"],
                  },
                },
              ],
            },
            {
              label: "no-block",
              operations: [
                {
                  kind: "grant-flags",
                  amount: 1,
                  duration: "permanent",
                  protectionFlags: ["CannotBlock"],
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    lineage: "none",
                    flags: [],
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
    recordId: 1804,
    torSlug: "ojos-de-serpiente",
    catalogueName: "ojos de serpiente",
  },
} satisfies IMyloCardEntry;
