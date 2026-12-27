import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Mercaderes",
    es: "Mercaderes",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, mueve Mercaderes a la Línea de Defensa y considéralo como un aliado bloqueador de fuerza 3. Al finalizar el turno, destrúyelo.",
  flavorText:
    "De Venecia a los reinos del emperador de mandarín, ellos son los amos y señores de las rutas comerciales.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
          fromZones: ["GoldPlay"],
          toZone: "defense",
        },
        {
          kind: "change-kind-or-lineage",
          amount: 0,
          duration: "turn",
          newKind: "ally",
        },
        {
          kind: "increase-own-force",
          amount: 3,
          duration: "turn",
        },
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
      usesPerTurn: 1,
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8748,
    torSlug: "mercaderes",
    catalogueName: "mercaderes",
  },
} satisfies IMyloCardEntry;
