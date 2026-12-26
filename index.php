<?php

load([
    'WhenHelp'      => 'classes/WhenHelp.php',
    'HelpInfoField' => 'classes/HelpInfoField.php',
], __DIR__);

Kirby::plugin(
    name: 'sergeoswald/panhelp',
    extends: [
        'options' => [
            'iconOn'   => 'question',
            'iconOff'  => 'hidden',
            'themeOn'  => '',
            'themeOff' => '',
        ],
        'fields' => [
            'helpinfo' => HelpInfoField::class,
        ],
        // A view button can only be referenced if it is declared in an area
        'areas' => [
            'phelp' => fn () => [
                'buttons' => [
                    'phelp' => fn () => [
                        'component' => 'k-phelp-view-button',
                        'props' => [
                            'iconOn'   => option('sergeoswald.panhelp.iconOn'),
                            'iconOff'  => option('sergeoswald.panhelp.iconOff'),
                            'themeOn'  => option('sergeoswald.panhelp.themeOn'),
                            'themeOff' => option('sergeoswald.panhelp.themeOff'),
                        ],
                    ],
                ],
            ],
        ],
    ],
    info: [
        'description' => 'Show or hide help fields in the Panel with a single toggle button',
        'license'     => 'MIT'
    ]
);
