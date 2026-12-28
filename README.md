# Panhelp

Show or hide help fields in the Kirby Panel with a single toggle button.

![Panhelp: a toggle button shows or hides the help fields of a Panel form (illustration)](https://raw.githubusercontent.com/serge-oswald/kirby-panhelp/e8203a70587dd34f327f6334de4c910cd538e0d0/panhelp-demo.svg)

![Panhelp: a toggle button shows or hides the help fields of a Panel form (illustration)](https://github.com/serge-oswald/kirby-panhelp/blob/main/panhelp-demo.svg)

## Why

Clients and editors who do not use Kirby every day often appreciate a short reminder of what each part of the Panel does. But filling blueprints with `info` fields that are always visible clutters the interface and gets in the way of people who already know what they are doing.

Panhelp adds a new field type, `helpinfo`, that is shown or hidden depending on a toggle button (`?`) placed in the Panel's view buttons. Editors who need the help turn it on. Everyone else turns it off and keeps a clean interface.

Panhelp is meant as a complement to the help plugins already available for Kirby, such as Help View and Helpsection, which are great for full help pages in a dedicated Panel view. Panhelp focuses on contextual help: short messages displayed right next to the fields they explain, written directly in your blueprints, so all the help stays in one place and follows the structure of your content.

## Requirements

- Kirby 6 (Panhelp does not work with Kirby 5 or older)
- The PHP version required by Kirby 6

## Installation

### Composer

```
composer require serge-oswald/kirby-panhelp
```

### Download

Download this repository and copy it to `/site/plugins/panhelp`.

## Setup: add the button to the Panel

The toggle is a Panel view button. Add `phelp` to the `viewButtons` option in `site/config/config.php`, on the views where you want it:

```php
<?php

return [
    'panel' => [
        'viewButtons' => [
            'page' => ['open', 'preview', 'settings', 'languages', 'status', 'phelp'],
            'site' => ['open', 'preview', 'languages', 'phelp'],
        ],
    ],
];
```

> **Warning:** this option defines the complete list of buttons for each view type. If you only write `['phelp']`, the default buttons disappear. Compare with the buttons you see in your Panel today and keep the ones you need (for example `versions`).

By default, help is hidden the first time a user opens the Panel. The button shows a question mark in both states: it is plain while help is hidden, and filled in the `love` color while help is displayed. Icons and colors can be changed (see Options below).

## Options

The toggle button can be customized in `site/config/config.php`, under the `serge-oswald.panhelp` key:

```php
<?php

return [
    'serge-oswald.panhelp' => [
        'iconOn'   => 'question',
        'iconOff'  => 'question',
        'themeOn'  => 'love',
        'themeOff' => '',
    ],
];
```

| Option | Default | Description |
|---|---|---|
| `iconOn` | `question` | Icon shown while help is displayed |
| `iconOff` | `question` | Icon shown while help is hidden |
| `themeOn` | `love` | Color theme of the button while help is displayed |
| `themeOff` | `''` (none) | Color theme of the button while help is hidden |

Icons can be any name from [Kirby's icon set](https://getkirby.com/docs/reference/panel/icons). Themes are the color themes of Kirby's `k-button` component, for example `love`. An empty string means no color.

The button is always filled while help is displayed, so the two states stay distinguishable even if you use the same icon and no color for both.

## Usage

Use the `helpinfo` field type in your blueprints and add the `whenhelp` option:

```yaml
fields:
  helpHidden:
    type: helpinfo
    text: "You can display the help with the button at the top of the page."
    whenhelp: false

  helpVisible:
    type: helpinfo
    theme: positive
    text: |
      <h3>Writing tips</h3>
      <p>Details for editors who are new to the Panel.</p>
    whenhelp: true
```

`helpinfo` is built on Kirby's core `info` field and accepts its options, such as `label`, `theme` and `text`. The text can use Markdown, KirbyText or HTML.

### The `whenhelp` option

| Value | The field is shown… |
|---|---|
| `true` | only when help is **on** |
| `false` | only when help is **off** |
| not set | always (like a regular `info` field) |

Setting `whenhelp: false` is handy for a short message such as "You can display the help with the button at the top of the page", which disappears as soon as help is turned on.

### Combining with Kirby's `when`

`whenhelp` works alongside Kirby's own `when` option, and both conditions must be met for the field to appear. A `helpinfo` field hidden by `when` stays hidden, whatever the state of the help button.

## How it works

`helpinfo` sends the `whenhelp` option to the Panel, where the field marks itself with a `data-whenhelp` attribute. The toggle button stores its state in the browser and sets a `data-phelp` attribute on the `<html>` element. A few lines of CSS hide the fields that do not match the current state, together with the grid cell that contains them, so no empty space is left behind.

## Limitations

- **Kirby 6 only.** The plugin relies on field classes and Panel APIs introduced in Kirby 6.
- **The state is stored in the browser** (`localStorage`). It is kept per browser and device, not per user account, and it is not synchronized between open tabs. Help is shown by default.
- **The CSS depends on the Panel's markup** (the `.k-column` class). A future Kirby update could require an adjustment of the plugin.

## License

MIT. See [LICENSE.md](LICENSE.md).
