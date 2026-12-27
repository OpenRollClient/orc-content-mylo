import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Tifon",
    es: "Tifon",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Tifón sea declarado atacante o bloqueador, al final del turno barájalo en tu Mazo Castillo.",
  flavorText: "El enemigo de Zeus jamás perdonará a su poderoso captor.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          timing: "turn-end",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          timing: "turn-end",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 1540,
    torSlug: "tifon",
    catalogueName: "tifon",
  },
} satisfies IMyloCardEntry;
