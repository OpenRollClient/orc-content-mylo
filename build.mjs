import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { MYLO_PRIMER_BLOQUE_EDITIONS as editions } from "./src/editions/meta.ts";
import { EMyloDuelTargetFlags as Target } from "./src/rules.ts";
import { cardFacets } from "./src/facets.ts";
import { compileBehavior, library } from "./behaviors.mjs";
import { resolveFlags, validateEntry } from "./validate.mjs";

const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const encode = (value) => Buffer.from(JSON.stringify(value) + "\n");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const directory = join(import.meta.dir, "src/editions");

export function parseCard(text) {
  // Card data never runs as JavaScript. The TS wrapper supplies editor checks.
  const match = text
    .trim()
    .match(
      /^import type\s*\{\s*IMyloCardEntry\s*\}\s*from\s*["']\.\.\/\.\.\/\.\.\/\.\.\/types\.ts["'];?\s*export default\s+(\{[\s\S]*\})\s+satisfies IMyloCardEntry;?$/,
    );
  assert(match, "Expected one declarative card entry");
  return Bun.JSON5.parse(match[1]);
}

export function loadEntries(edition) {
  const folder = join(directory, edition.slug, "entries");
  assert(
    lstatSync(folder).isDirectory() &&
      lstatSync(join(directory, edition.slug)).isDirectory(),
  );
  return readdirSync(folder, { withFileTypes: true }).map((dir) => {
    assert(
      dir.isDirectory() && slugPattern.test(dir.name),
      "Invalid card folder " + dir.name,
    );
    const path = join(folder, dir.name, "index.ts");
    assert(lstatSync(path).isFile(), path);
    try {
      return { slug: dir.name, data: parseCard(readFileSync(path, "utf8")) };
    } catch (cause) {
      throw new Error("Invalid card " + path, { cause });
    }
  });
}

export function packEdition(edition, entries, namePools) {
  const { slug, editionId, mediaSlug, expectedCount } = edition;
  assert(slugPattern.test(slug) && slugPattern.test(mediaSlug));
  assert(Number.isInteger(editionId) && editionId > 0 && editionId <= 999);
  assert.equal(entries.length, expectedCount, slug);
  const seen = new Set(),
    names = {},
    cards = [],
    original = [];
  for (const { slug: cardSlug, data: raw } of [...entries].sort(
    (a, b) => Number(a.data.printingNumber) - Number(b.data.printingNumber),
  )) {
    // The edition wire format keeps a uniform event list. Only author the
    // field on cards that actually have triggers.
    const { flavorOnly, ...entry } = raw;
    if (Object.hasOwn(entry, "behavior"))
      assert(
        Array.isArray(entry.behavior) && entry.behavior.length > 0,
        cardSlug + " omit behavior on a card without triggers",
      );
    const fieldsWithFlags = resolveFlags({
      ...entry,
      behavior: entry.behavior ?? [],
    });
    const data = {
      ...fieldsWithFlags,
      behavior: compileBehavior(fieldsWithFlags.behavior),
    };
    const {
      printingNumber,
      source,
      name,
      original: previous,
      ...fields
    } = data;
    assert(
      slugPattern.test(cardSlug) && !seen.has(cardSlug),
      "Invalid or duplicate card slug " + cardSlug,
    );
    seen.add(cardSlug);
    assert(
      typeof printingNumber === "string" &&
        /^\d{3}$/.test(printingNumber) &&
        printingNumber !== "000",
      cardSlug,
    );
    assert(
      !Object.hasOwn(names, printingNumber),
      "Duplicate printing " + printingNumber,
    );
    validateEntry(data, cardSlug, flavorOnly);
    for (const ability of fields.behavior) {
      for (const op of ability.operations) {
        if (op.publicNamePool === undefined) continue;
        assert.equal(op.chooseKind, "choose-card-name");
        assert.deepEqual(op.publicNamePool, []);
        const includeGold = ability.operations.some(({ target, useName, aura }) =>
          (useName && aura?.suppress && !aura.kindFlags) ||
          ((target?.flags & Target.MatchChosenName) && (target.flags & Target.IncludeGold)),
        );
        const pool = includeGold ? namePools?.all : namePools?.nonGold;
        assert(pool?.length, "Missing public Primer Bloque name pool");
        op.publicNamePool = pool;
      }
    }
    names[printingNumber] = name;
    const id = [
      "mylo",
      String(editionId).padStart(3, "0"),
      printingNumber,
      cardSlug,
    ].join("-");
    cards.push({
      id,
      slug: cardSlug,
      editionSlug: slug,
      mediaSlug: cardSlug,
      ...fields,
      portraitPath: [
        "static",
        "mylo",
        mediaSlug,
        cardSlug,
        "portrait.png",
      ].join("/"),
      source: { ...source, editionId, printingNumber },
      facets: cardFacets(editionId, fields),
    });
    if (slug === "espada-sagrada")
      original.push(
        previous ?? {
          kind: fields.kind,
          printedKeywords: fields.printedKeywords,
        },
      );
    else assert(!previous, id);
  }
  return encode({
    schema: 2,
    edition,
    cards,
    names,
    ...(original.length ? { original } : {}),
  });
}

export function publicNames(sources) {
  const labels = new Map();
  const nonGold = new Set();
  for (const { cards } of sources)
    for (const { slug, data } of cards) {
      const key = data.rules?.cardNameKey ?? slug;
      if (data.kind !== "gold") nonGold.add(key);
      if (!labels.has(key)) labels.set(key, data.name.es);
    }
  const all = [...labels].sort(([a], [b]) => a.localeCompare(b, "en"))
    .map(([key, label]) => ({ key, label }));
  return { all, nonGold: all.filter(({ key }) => nonGold.has(key)) };
}

export function build() {
  const files = new Map(),
    ids = new Set(),
    entries = [],
    editionIds = new Set();
  const directories = readdirSync(directory, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  assert.deepEqual(directories, editions.map((e) => e.slug).sort());
  // Always build guesses from the entire public format, independent of the two decks.
  const sources = editions.map(edition => ({ edition, cards: loadEntries(edition) }));
  const namePools = publicNames(sources);
  for (const { edition, cards: sourceCards } of sources) {
    const { slug, editionId } = edition;
    assert(!editionIds.has(editionId), "Duplicate edition ID");
    editionIds.add(editionId);
    const bytes = packEdition(edition, sourceCards, namePools);
    const { cards } = JSON.parse(bytes);
    for (const { id } of cards) {
      assert(!ids.has(id), "Duplicate card " + id);
      ids.add(id);
    }
    const sha256 = digest(bytes);
    const path = slug + "." + sha256.slice(0, 16) + ".json";
    files.set(path, bytes);
    entries.push({
      slug,
      editionId,
      path,
      count: cards.length,
      bytes: bytes.length,
      sha256,
    });
  }
  const bytes = encode(library());
  const sha256 = digest(bytes);
  const behaviors = {
    path: "behaviors." + sha256.slice(0, 16) + ".json",
    bytes: bytes.length,
    sha256,
  };
  files.set(behaviors.path, bytes);
  const contentId =
    "mylo-" + digest(encode({ entries, behaviors })).slice(0, 16);
  const manifest = {
    schema: 2,
    contentId,
    count: ids.size,
    editions: entries,
    behaviors,
  };
  files.set("manifest.json", encode(manifest));
  return { manifest, files };
}

export function verifyEditionFacets(editionId, cards) {
  for (const card of cards)
    assert.deepEqual(card.facets, cardFacets(editionId, card), card.id);
}

export function verify(directory, files) {
  assert.deepEqual(readdirSync(directory).sort(), [...files.keys()].sort());
  for (const [path, bytes] of files)
    assert.equal(
      digest(readFileSync(join(directory, path))),
      digest(bytes),
      path,
    );
  const { editions } = JSON.parse(files.get("manifest.json"));
  for (const { editionId, path } of editions)
    verifyEditionFacets(editionId, JSON.parse(files.get(path)).cards);
}

if (import.meta.main) {
  const { manifest, files } = await build();
  const directory = join(import.meta.dir, "build", manifest.contentId);
  mkdirSync(directory, { recursive: true });
  for (const [path, bytes] of files) {
    try {
      writeFileSync(join(directory, path), bytes, { flag: "wx" });
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
  }
  verify(directory, files);
  console.log(
    manifest.contentId,
    manifest.count,
    "cards,",
    files.size,
    "verified files",
  );
}
