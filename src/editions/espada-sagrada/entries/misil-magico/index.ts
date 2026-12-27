import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Magic Missile",
    es: "Misil Mágico",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "draw", "modify-force"],
  abilityNotes: [
    "During the Talisman war, choose to draw 2 or give an Ally 2 Force through turn end.",
  ],
  abilityTextEs:
    "En guerra de Talismanes, elige entre robar 2 cartas o que un Aliado gane + 2 a la fuerza hasta el final del turno.",
  flavorText:
    "Uno de los más efectivos hechizos de Merlín, puede traspasar una armadura sin el uso de arma alguna.",
  rules: {
    flags: ["BattleOnly"],
  },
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
              label: "draw-2",
              operations: [
                {
                  kind: "draw",
                  amount: 2,
                  fromZones: "castle",
                },
              ],
            },
            {
              label: "ally-plus-2-force",
              operations: [
                {
                  kind: "modify-turn-force",
                  amount: 2,
                  target: {
                    side: "any",
                    area: "single",
                    lineage: "none",
                    flags: [],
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
    recordId: 1392,
    torSlug: "misil-magico",
    catalogueName: "misil magico",
    unityArtworkId: 516,
  },
} satisfies IMyloCardEntry;
