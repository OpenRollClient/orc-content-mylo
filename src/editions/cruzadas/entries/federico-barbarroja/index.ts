import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Federico Barbarroja",
    es: "Federico Barbarroja",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "weapon-attachment"],
  abilityNotes: [
    "Extension 019. Unlimited Weapons. Castle damage permits a search for an Ally matching current Force.",
  ],
  abilityTextEs:
    "No tiene límite de Armas. Si hace daño al mazo castillo oponente, puedes buscar un Aliado de su misma fuerza en tu mazo castillo y ponerlo en tu línea de defensa.",
  flavorText:
    "Del Sacro imperio Romano Germánico. Hasta las ardientes arenas del desierto, sólo su nombre ruge en el cielo.",
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: "castle",
          toZone: "defense",
          placement: "free-play",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            equalSourceForce: 1,
          },
          optional: 1,
        },
      ],
    },
  ],
  rules: {
    flags: ["UnlimitedWeapons"],
  },
  source: {
    recordId: 8731,
    torSlug: "federico_barbarroja",
    catalogueName: "federico barbarroja",
  },
} satisfies IMyloCardEntry;
