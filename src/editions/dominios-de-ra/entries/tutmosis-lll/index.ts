import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Tutmosis Lll",
    es: "Tutmosis Lll",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Tutmosis lll no puede ser declarado bloqueador. Mientras Tutmosis lll esté en tu Línea de Ataque, no puede ser afectado por Talismanes oponentes.",
  flavorText:
    "El guerrero del desierto recorre los caminos recobrando la gloria del pasado Egipto, y construyendo una nueva era de esplendor.",
  rules: {
    protectionFlags: ["CannotBlock"],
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
  behavior: [],
  source: {
    recordId: 1764,
    torSlug: "tutmosis-lll",
    catalogueName: "tutmosis lll",
  },
} satisfies IMyloCardEntry;
