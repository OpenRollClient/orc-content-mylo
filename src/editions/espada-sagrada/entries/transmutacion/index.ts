import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Transmutation",
    es: "Transmutación",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [
    "cancel-or-suppress",
    "change-type-or-race",
    "attack-or-block",
    "modify-force",
  ],
  abilityNotes: [
    "During your vigil, suppress your Totems' abilities and treat them as Allies through turn end.",
    "They can attack in your attack phase with Force equal to their cost.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y hasta el final del turno, tus Tótem pierden su habilidad y se consideran Aliados. En tu fase de ataque pueden ser declarados atacantes, con fuerza igual a su coste.",
  flavorText:
    "El agua en vinagre, la sangre en fuego. Tu cuerpo guarda muchos secretos, pequeño hermano",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          duration: "turn",
        },
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          newKind: "ally",
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          dynamicAmount: "target-cost",
          duration: "turn",
          restoreZone: 1,
          cardFlags: ["AttackOnEntry"],
        },
      ],
    },
  ],
  rules: {
    flags: ["VigilOnly"],
  },
  source: {
    recordId: 1321,
    torSlug: "transmutacion",
    catalogueName: "transmutacion",
    unityArtworkId: 445,
  },
} satisfies IMyloCardEntry;
