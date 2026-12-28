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

## Primer Bloque revisions

Mythos resolves saved lists and presets against the installed printing ID. Preserve that ID, the original Spanish fields and the legacy layout data when changing a rule. Encode effects with the shared operations, conditions and flags. A nonstandard deck cap belongs in `copyLimit` on the printing. Unique and Mercenary use their own keyword rules. Revalidate saved decks before play. A new limit can require the player to replace extra copies.

The December 2026 review adopts selected newer versions in Mythos. These choices do not establish retroactive errata for a historical format.

- The [2026 Raciales oracle](https://blog.myl.cl/wp-content/uploads/2026/11/Oraculo-Raciales-PB-2026-v1.2_compressed.pdf) covers Sir Owen, Lady Rachel, Draco Águila, Oberón, Amazonas Guerreras, Las Musas and Talos. The [Draco ruling](https://blog.myl.cl/comunicado-desarrollo-draco-aguila/) sets its six-copy limit.
- The [2026 Toolkit](https://blog.myl.cl/wp-content/uploads/2026/03/Oraculo-Toolkit-PB-2026-v1.1.pdf) covers Herrero, Tótem del Errante, Atenas, Templo de Isis and Carro Real. Catalogue checks include [Abu Simbel](https://myths.cl/cartas/DOM-490/) and [Luz Esmeralda](https://myths.cl/cartas/HIJ-517/).
- The [September FAQ](https://blog.myl.cl/wp-content/uploads/2023/09/Documento-de-Preguntas-Frecuentes-MyL-Primer-Bloque-Septiembre-2023.pdf) and [April update](https://blog.myl.cl/faq-pbx-abril-2024/) informed timing and targeting changes for Ogham, Cruz Templaria, Sir Robin de Lockesley, Traficante de Esclavos, Arde Troya, Felipe II, Idmon el Adivino and Cárcel para el Mal.

Public rework listings include multiple products with the same names. A name match alone cannot identify which ability should apply. Keep unresolved entries playable under their supplied rules until a revision can be checked and expressed faithfully. The build validates the encoded mechanics and their numeric filters. It does not verify external catalogue coverage.
