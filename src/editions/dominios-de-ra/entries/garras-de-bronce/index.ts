import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "Garras de Bronce",
    es: "Garras de Bronce",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Garras de Bronce gana 3 a la fuerza cuando bloquea. Si el portador es de raza Sacerdote, además es Indestructible desde la Fase de Batalla Mitológica hasta la Fase Final.",
  flavorText:
    "Soy yo, el último del batallón de Qadesh mis hermanos y compañeros han muerto. Vencí ayer, venceré hoy, aunque toda pelea contra el mismo faraón. Ahora mi misión es proteger a los escribanos y sacerdotes.",
  rules: { forceModifiers: [{ condition: "bearer", amount: 3, lineage: "none" }] },
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          cardFlags: ["Indestructible"],
          duration: "turn",
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            bearerOnly: 1,
          },
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          cardFlags: ["Indestructible"],
          duration: "turn",
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            bearerOnly: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1814,
    torSlug: "garras-de-bronce",
    catalogueName: "garras de bronce",
  },
} satisfies IMyloCardEntry;
