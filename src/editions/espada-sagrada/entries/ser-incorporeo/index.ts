import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "203",
  name: {
    en: "Incorporeal Being",
    es: "Ser Incorpóreo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "Allow an Ally to block unblockable Allies for the rest of the game.",
  ],
  abilityTextEs:
    "Un Aliado puede bloquear Aliados imbloqueables, hasta el final del juego.",
  flavorText:
    "Monstruos nacidos de la oscuridad despreciando todo lo vivo, ayudando a los perversos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
          combatFlags: ["CanBlockUnblockable"],
        },
      ],
    },
  ],
  source: {
    recordId: 1479,
    torSlug: "ser-incorporeo",
    catalogueName: "ser incorporeo",
    unityArtworkId: 603,
  },
} satisfies IMyloCardEntry;
