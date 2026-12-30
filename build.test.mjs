import { coverage } from "./mechanics.mjs";
import { expect, test } from "bun:test";
import { MYLO_PRIMER_BLOQUE_EDITIONS as editions } from "./src/editions/meta.ts";
import { EMyloDuelZoneFlags } from "./src/rules.ts";
import { build, loadEntries, packEdition as packWithNames, parseCard, publicNames } from "./build.mjs";
import { compileBehavior, library } from "./behaviors.mjs";

const names = publicNames(editions.map(edition => ({ cards: loadEntries(edition) })));
const packEdition = (edition, entries) => packWithNames(edition, entries, names);
const ra = editions.find((edition) => edition.editionId === 21);
const entries = loadEntries(ra);
const cards = JSON.parse(packEdition(ra, entries)).cards;

test("the edition source ID and the printing number identify a card, and its folder locates its portrait", () => {
  const amon = cards.find((card) => card.slug === "amon");
  expect(amon.id).toBe("mylo-021-001-amon");
  expect(amon.portraitPath).toBe(
    "static/mylo/dominios-de-ra/amon/portrait.png",
  );
  expect(amon.source.editionId).toBe(21);
  expect(amon.abilityTextEs).toBe(
    entries.find((e) => e.slug === "amon").data.abilityTextEs,
  );
  const renamed = entries.map((e) =>
    e.slug === "amon" ? { ...e, slug: "test-portrait" } : e,
  );
  const item = JSON.parse(packEdition(ra, renamed)).cards[0];
  expect(item.id).toBe("mylo-021-001-test-portrait");
  expect(item.portraitPath).toBe(
    "static/mylo/dominios-de-ra/test-portrait/portrait.png",
  );
});

test("builds have stable content IDs and one shared behavior library", () => {
  const a = build(),
    b = build();
  expect(a.manifest).toEqual(b.manifest);
  expect(a.files.size).toBe(editions.length + 2);
  expect(a.manifest.count).toBe(1330);
  for (const [name, bytes] of a.files)
    expect(bytes.equals(b.files.get(name))).toBe(true);
  expect(
    packEdition(ra, [...entries].reverse()).equals(packEdition(ra, entries)),
  ).toBe(true);
});

function draw(source) {
  return { kind: "draw", amount: 2, fromZones: source };
}
test("draw templates are reusable across zones and nested choices", () => {
  const [ability] = compileBehavior([
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        { kind: "draw" },
        draw("graveyard"),
        {
          kind: "choose-mode",
          amount: 1,
          modes: [{ label: "recover", operations: [draw("banished")] }],
        },
      ],
    },
  ]);
  expect(ability.operations[0]).toEqual({
    kind: "draw",
    amount: 1,
    maxTargetForce: null,
    fromZones: EMyloDuelZoneFlags.Castle,
  });
  expect(ability.operations[1].fromZones).toBe(EMyloDuelZoneFlags.Graveyard);
  expect(ability.operations[2].modes[0].operations[0].fromZones).toBe(
    EMyloDuelZoneFlags.Banished,
  );
  const shared = library();
  expect(shared.operations.draw.text.en).toContain("{source}");
  expect(shared.lexicon.grammar.event.es).toContain("{actions}");
  for (const source of [0, "hand", "unknown", EMyloDuelZoneFlags.AllPlay])
    expect(() => compileBehavior([{ operations: [draw(source)] }])).toThrow();
});

test("reject executable card sources, malformed IDs, duplicate printings and invented operations", () => {
  expect(() => parseCard('export default fetch("x")')).toThrow();
  const modified = (patch) =>
    packEdition(
      ra,
      entries.map((e, i) => (i ? e : { ...e, data: { ...e.data, ...patch } })),
    );
  expect(() => modified({ printingNumber: "2" })).toThrow();
  expect(() =>
    modified({ printingNumber: entries[1].data.printingNumber }),
  ).toThrow();
  expect(() => modified({ portraitPath: "manual.png" })).toThrow();
  expect(() =>
    modified({ behavior: [{ operations: [{ kind: "invented" }] }] }),
  ).toThrow();
  expect(() =>
    modified({
      behavior: [{ trigger: "attack", operations: [draw("castle")] }],
    }),
  ).toThrow();
  expect(() =>
    packEdition(
      ra,
      entries.map((e, i) => (i ? e : { ...e, slug: "../outside" })),
    ),
  ).toThrow();
});

test("named flags compile by context and unsupported effects cannot slip into play", () => {
  const first = entries[0];
  const pack = (data) =>
    JSON.parse(
      packEdition(ra, [{ ...first, data }, ...entries.slice(1)]),
    ).cards.find((card) => card.slug === first.slug);
  const { deferredReason, ...base } = first.data;
  const data = {
    ...base,
    rules: { flags: ["BearerUnblockable"] },
    printedKeywords: ["Unique"],
  };
  expect(pack(data).rules.flags).toBe(1 << 11);
  expect(pack(data).printedKeywords).toBe(1 << 10);
  expect(() => pack({ ...data, rules: { flags: ["SelfOnly"] } })).toThrow();
  expect(() =>
    pack({ ...data, rules: { flags: ["Unique", "Unique"] } }),
  ).toThrow();
  expect(() =>
    pack({
      ...data,
      behavior: [
        {
          trigger: "enter",
          goldCost: 0,
          operations: [{ kind: "draw", fromZones: "graveyard", amount: -1 }],
        },
      ],
    }),
  ).toThrow();
});

test("all 394 printings are grouped once and have executable rules", () => {
  const result = coverage();
  expect(result.total).toBe(394);
  expect(result.enabled).toBe(result.total);
  expect(result.sections.flatMap((s) => s.remaining)).toEqual([]);
});

test("only valid printed caps and in-range keyword bits can enter a pack", () => {
  const check = (fields) =>
    packEdition(ra, entries.map((e, i) =>
      i === 0 ? { ...e, data: { ...e.data, ...fields } } : e,
    ));
  for (const copyLimit of [0, 1.5, 51, "6", null])
    expect(() => check({ copyLimit })).toThrow(/invalid copy limit/);
  for (const printedKeywords of [["Unique"], ["Mercenary"]])
    expect(() => check({ copyLimit: 6, printedKeywords })).toThrow(/invalid copy limit/);
  for (const printedKeywords of [1 << 29, 2 ** 32, -1])
    expect(() => check({ printedKeywords })).toThrow();
});
