import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Nut",
    es: "Nut",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Nut está en tu Línea de Defensa o en tu Línea de Ataque, puedes barajarlo en tu Mazo Castillo para buscar un Aliado de raza Eterno o Sacerdote y ponerlo en tu Mano.",
  flavorText:
    "Aunque el cosmos puede morir, puedo ver a la juventud regresar a mí, como un bálsamo que me devuelve la fe y me lleva al lugar de la santa esperanza.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle", "Graveyard", "Banished"],
            kindFlags: ["Ally"],
            lineageFlags: ["Eternal", "Priest"],
          },
          fromZones: ["Castle", "Graveyard", "Banished"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      activationCosts: [
        {
          kind: "shuffle-self-into-castle",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1760,
    torSlug: "nut",
    catalogueName: "nut",
  },
} satisfies IMyloCardEntry;
