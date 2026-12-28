import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Rooftop Courier of Velvetstairs",
    es: "Mensajera acróbata de Gradas de Terciopelo",
    de: "Dachbotin von Samtstiege",
    fr: "Messagère des toits de Marches de Velours",
    zh: "绒阶巷的飞檐信使",
    jp: "ビロード坂の屋根伝いの飛脚",
  },
  flavor: {
    en: "Even the steps wear slippers here. Her letters smell of soot and pine.",
    es: "Aquí hasta los peldaños llevan pantuflas. Sus cartas huelen a hollín y a pino.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Ici, même les marches portent des chaussons. Ses lettres sentent la suie et le pin.",
    zh: "这里连台阶都穿着软底鞋。她的信有烟灰和松木的气味。",
    jp: "ここでは石段まで上履きを履く。彼女の手紙は煤と松の匂いがする。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
