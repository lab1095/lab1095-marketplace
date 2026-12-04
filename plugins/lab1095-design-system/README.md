# LAB1095 Design System

The LAB1095 design system plugin packages the portable `lab1095-design-system` skill, design tokens, brand assets, and a visual compliance auditor. The complete plugin supports Claude Code, Codex, and Google Antigravity. Rakazo installs the text-only skill and references; its assets, tokens, and audit script are not available there.

## Install

See the [marketplace README](../../README.md) for each platform. For Antigravity:

```sh
agy plugin install https://github.com/lab1095/lab1095-marketplace/plugins/lab1095-design-system
```

The skill can also be copied or linked into a compatible skills directory. See its [README](skills/lab1095-design-system/README.md).

Assets, tokens, and scripts live at the plugin root, outside `skills/`.

## Contents

- Brand identity, voice, components, data visualization, motion, and channel guidance.
- W3C DTCG JSON, CSS custom properties, and Tailwind CSS v4 tokens.
- Official brand assets and fonts: DM Sans and Architects Daughter are distributed under the SIL Open Font License. Avenir Next LT Pro is the licensed brand font when installed locally; it is not distributed here. DM Sans or Inter is the approved fallback.
- A zero-dependency Node.js brand audit script.
