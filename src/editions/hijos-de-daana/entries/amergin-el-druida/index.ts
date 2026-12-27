import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Amergin el Druida",
    es: "Amergin el Druida",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea barajado en el Mazo Castillo, puedes buscar un Aliado en tu Cementerio y ponerlo en juego sin pagar su coste.",
  flavorText:
    "El lider de los Milesianos, los primeros irlandeses, recibirá tres dones de los viejos dioses, para salvar a su gente y llamar a la justicia.",
  behavior: [
    {
      trigger: "response-play",
      unlimitedUses: 1,
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "defense",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          placement: "free-play",
        },
      ],
      responseTriggers: ["ally-shuffled"],
      triggerFilter: {
        side: "own",
      },
    },
  ],
  source: {
    recordId: 8896,
    torSlug: "amergin_el_druida",
    catalogueName: "amergin el druida",
  },
} satisfies IMyloCardEntry;
