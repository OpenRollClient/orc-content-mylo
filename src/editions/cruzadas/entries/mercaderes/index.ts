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
  abilityFamilies: ["attack-or-block", "modify-force", "destroy"],
  abilityNotes: [
    "Turn this Gold into a three-Force blocker when the rival attacks. Destroy it at Final.",
  ],
  abilityTextEs:
    "En respuesta a un ataque oponente, mueve Mercaderes a la Línea de Defensa y considéralo como un aliado bloqueador de fuerza 3. Al finalizar el turno, destrúyelo.",
  flavorText:
    "De Venecia a los reinos del emperador de mandarín, ellos son los amos y señores de las rutas comerciales.",
  goldValue: 1,
  rules: { flags: ["ActiveGold"] },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["attack-declaration"],
      triggerFilter: { side: "opposing" },
      usesPerTurn: 1,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 3,
          newKind: "ally",
          target: { side: "own", area: "all", lineage: "none", flags: ["SelfOnly", "IncludeGold"] },
          dynamicAmount: "fixed",
          duration: "turn",
          restoreZone: 1,
          cardFlags: ["BlockOnly"],
        },
        { kind: "schedule-self-destruction", amount: 0 },
      ],
    },
  ],
  source: {
    recordId: 8748,
    torSlug: "mercaderes",
    catalogueName: "mercaderes",
  },
} satisfies IMyloCardEntry;
