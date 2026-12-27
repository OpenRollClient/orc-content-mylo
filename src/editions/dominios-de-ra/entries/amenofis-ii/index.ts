import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Amenofis II",
    es: "Amenofis II",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 5,
  force: 4,
  printedKeywords: ["Unblockable"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Amenofis ll esté en juego, todos tus Aliados de raza Faraón ganan 2 a la fuerza y son Imbloqueables. Si Amenofis ll porta un Arma, todos tus Aliados de raza Faraón en Línea de Ataque no pueden ser afectados por Talismanes oponentes.",
  flavorText:
    "Él será el amo del mundo conocido, su poder será único, y su habilidad en el campo de batalla, si par. De todas formas, siempre hay sombras que amenazan al trono, por eso un faraón ha de dormir con su espada en la mano.",
  rules: {
    flags: ["Unblockable"],
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 2,
        lineage: "pharaoh",
        flags: ["GrantsUnblockable"],
      },
    ],
  },
  behavior: [
    {
      trigger: "start-of-combat",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "pharaoh",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "turn",
          protectionFlags: ["ImmuneOpposingTalismans"],
        },
      ],
      condition: {
        kind: "has-attached-weapon",
        count: 1,
      },
    },
  ],
  source: {
    recordId: 1767,
    torSlug: "amenofis-ll",
    catalogueName: "amenofis ll",
  },
} satisfies IMyloCardEntry;
