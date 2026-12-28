# Mylo card catalog

Edit a printing in `src/editions/<edition>/entries/<card>/index.ts`. Each file describes one card. The build packs all cards from an edition together. A separate shared bundle contains action templates and the language used to describe them.

## Find a card

[Amón](src/editions/dominios-de-ra/entries/amon/index.ts) has source edition ID 21 and printing number 001. Its ID is `mylo-021-001-amon`. The edition ID comes from [edition metadata](src/editions/meta.ts). The card folder supplies the final slug. Renaming that folder changes both the canonical ID and the portrait lookup.

The portrait path is `static/mylo/<edition media slug>/<card slug>/portrait.png`. The host can select other encodings and thumbnails using the same prefix. Artwork stays in shared storage.

## Write an ability

[Leonor de Aquitania](src/editions/cruzadas/entries/leonor-de-aquitania/index.ts) draws a card on entering play.

```ts
behavior: [
  {
    trigger: "enter",
    goldCost: 0,
    operations: [{ kind: "draw", amount: 1, fromZones: "castle" }],
  },
];
```

The [draw entry](src/behaviors/entries/draw/index.ts) defines the defaults, translated templates and opponent variant. Use `"graveyard"` or `"banished"` to draw from the graveyard or exile. A draw takes cards in zone order. Use `move-card` for a selection, as in [Sanador](src/editions/tierras-altas/entries/sanador/index.ts).

Each item in `behavior` has its own event. Operations inside an item resolve in order. A renderer can join the resulting descriptions with newlines or spaces. [Events](src/behaviors/events.json), [zones](src/behaviors/zones.json), [grammar](src/behaviors/grammar.json), [flags](src/behaviors/flags.json) and [qualifiers](src/behaviors/qualifiers.json) supply English, Spanish, German, French, Chinese and Japanese phrases. Keep identical template parameters across translations.

Keep `abilityTextEs` as printed. The game uses the structured data for play and text generation. Continuous effects, equipment requirements and stat modifiers go in `rules`. See [Escudo Solar](src/editions/hijos-de-daana/entries/escudo-solar/index.ts) for an example. Use flag names in source files. The builder converts them to numeric masks.

In the eight edition folders, omit `behavior` on cards with only continuous rules and on basic cards with no effects. The builder rejects empty event lists in these sources and supplies an empty list in the packed data for compatibility. An entry condition or an activation cost can apply even when the event has no operations.

A printed ability needs an executable trigger or a passive rule. When a printing uses the ability field solely for flavor, preserve its original text in `abilityTextEs` and set `flavorOnly: 1`. This editorial marker stays out of the bundle. If a mechanic is unavailable, provide `deferredReason` and omit both `behavior` and `rules`. Deferred cards stay out of playable decks.

## Build and verify

Use the Bun version in `.bun-version`. No package installation is needed.

```sh
bun run test
bun run build
```

The builder reads declarative entries as data, validates references and rule fields, and writes `build/mylo-<digest>/manifest.json`. The manifest lists each edition and the shared behavior file with their byte lengths and SHA-256 hashes. Verify the manifest and bundle bytes before loading. Content hashes let unchanged editions stay cached when another edition changes.

See the [entry types](src/types.ts) and [duel contracts](src/rules.ts) for the available fields.

## Rule coverage

[Mechanic groups](mechanics.json) assign each of the 394 originally deferred printings to its primary missing rule. Run `bun run coverage` to see which entries have rules, `bun run coverage --remaining` for the unresolved cases, or `bun run coverage --json` for automation. The report reads the compiled entries. Gameplay tests in ORC check what those rules do. The group list stays outside the client bundles.
