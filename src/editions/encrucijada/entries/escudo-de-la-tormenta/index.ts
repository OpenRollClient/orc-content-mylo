import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "277",
  name: {
    en: "Escudo de la Tormenta",
    es: "Escudo de la Tormenta",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "protection", "modify-force", "move-or-reorder"],
  abilityNotes: [
    "Bearer gains one Force and an extra Weapon slot. Shuffle a friendly Weapon to prevent the bearer leaving.",
  ],
  abilityTextEs:
    "El portador de Escudo de Tormenta gana 2 a la fuerza. En respuesta a que el portador salga del juego, barájalo en tu Mazo Castillo.",
  flavorText:
    "Confeccionado a partir de una lágrima de Ra, barrerá con la escoria invasora y protegerá a los hijos del Ken, como lo hubiese hecho el mismo Ra.",
  rules: {
    weaponCapacityBonus: 1,
    forceModifiers: [{ condition: "bearer", amount: 1, lineage: "none" }],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      unlimitedUses: 1,
      responseAffectsBearer: 1,
      responseTriggers: ["destruction", "banish", "shuffle", "leave-play"],
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 1,
          maxCount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Weapon"],
            zones: ["InPlay"],
          },
        },
        { kind: "prevent-effect", amount: 0, preventKind: "departure", duration: "immediate" },
      ],
    },
  ],
  source: {
    recordId: 9264,
    torSlug: "escudo_de_la_tormenta",
    catalogueName: "escudo de la tormenta",
  },
} satisfies IMyloCardEntry;
