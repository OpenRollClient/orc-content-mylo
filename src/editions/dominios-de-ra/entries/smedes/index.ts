import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Smedes",
    es: "Smedes",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["Ra #211. On entry you may destroy an opposing Ally with four or more Force."],
  abilityTextEs:
    "Cuando Smedes entra en juego, puedes destruir uno de tus Aliados de fuerza 4 o más para que Smedes gane 3 a la fuerza permanentemente.",
  flavorText:
    "Seré Faraón cuando nadie quiera tomar las armas, lluvias de sangre caerán sobre mis enemigos. ¡Dioses de lo alto, contemplen al hombre más fuerte de todo Egipto!.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          optional: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            minForce: 4,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1846,
    torSlug: "smedes",
    catalogueName: "smedes",
  },
} satisfies IMyloCardEntry;
