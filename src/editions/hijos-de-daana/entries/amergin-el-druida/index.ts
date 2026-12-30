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
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["search", "play-permission", "mill"],
  abilityNotes: [
    "Daana Anniversary. Free Druid recovery excluding this name. Mill by the Force of another friendly Druid once in Vigil.",
  ],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea barajado en el Mazo Castillo, puedes buscar un Aliado en tu Cementerio y ponerlo en juego sin pagar su coste.",
  flavorText:
    "El lider de los Milesianos, los primeros irlandeses, recibirá tres dones de los viejos dioses, para salvar a su gente y llamar a la justicia.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
          invokeTrigger: "enter",
          target: {
            side: "own",
            area: "single",
            flags: ["ExcludeNamed"],
            cardNameKey: "amergin-el-druida",
            lineage: "none",
            nameWord: "druida",
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
          dynamicAmount: "target-force",
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["ExcludeSelf"],
            lineage: "none",
            nameWord: "druida",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8896,
    torSlug: "amergin_el_druida",
    catalogueName: "amergin el druida",
  },
} satisfies IMyloCardEntry;
