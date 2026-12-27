import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "225",
  name: {
    en: "Libro de los Muertos",
    es: "Libro de los Muertos",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Libro de los Muertos esté en tu Reserva, si tienes uno o más Aliados de raza Eterno en juego, en respuesta a que uno o más de tus Aliados sea destruido por una carta o Habilidad oponente, son barajados. Carta Única.",
  flavorText:
    "El objeto de este libro era permitir al difunto salvar los peligros que se le presentaban después de la muerte, instruyéndolo en las palabras que le permitían ingresar a los diversos estados del inframundo.",
  goldValue: 1,
  rules: {
    flags: ["Unique", "ActiveGold"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      condition: {
        kind: "min-own-lineage-in-play",
        count: 1,
        lineage: "eternal",
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1973,
    torSlug: "libro-de-los-muertos",
    catalogueName: "libro de los muertos",
  },
} satisfies IMyloCardEntry;
