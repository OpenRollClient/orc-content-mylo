import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "350",
  name: {
    en: "Tacticas de Guerra",
    es: "Tacticas de Guerra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, juega Tácticas de Guerra para que tus Aliados que porten algún Arma vuelvan a la Línea de Defensa y puedan ser declarados Bloqueadores",
  flavorText:
    "La única forma de ganar es dividir a nuestro enemigo, aunque tengan muchas más armas que nosotros.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["RequiresWeapon"],
            zones: ["Attack"],
          },
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 9207,
    torSlug: "tacticas_de_guerra",
    catalogueName: "tacticas de guerra",
  },
} satisfies IMyloCardEntry;
