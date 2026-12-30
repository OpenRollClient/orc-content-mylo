import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Tutmosis III",
    es: "Tutmosis III",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["mill", "protection"],
  abilityNotes: [],
  abilityTextEs:
    "Tutmosis lll no puede ser declarado bloqueador. Mientras Tutmosis lll esté en tu Línea de Ataque, no puede ser afectado por Talismanes oponentes.",
  flavorText:
    "El guerrero del desierto recorre los caminos recobrando la gloria del pasado Egipto, y construyendo una nueva era de esplendor.",
  rules: {
    flags: ["AttackOnEntry"],
    cardNameKey: "tutmosis-iii",
    forceModifiers: [
      {
        condition: "self-while-attacking",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "source-attacking",
        },
        grantedProtectionFlags: ["ImmuneOpposingTalismans"],
      },
    ],
  },
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
          dynamicAmount: "total-ally-count",
          dynamicNameWord: "guerrero",
        },
      ],
    },
  ],
  source: {
    recordId: 1764,
    torSlug: "tutmosis-lll",
    catalogueName: "tutmosis lll",
  },
} satisfies IMyloCardEntry;
