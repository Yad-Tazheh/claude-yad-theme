# Yad theme for Claude Code

A theme mod for the Claude Code desktop app, with a stats bar built in.

- 🌌 **Starfield backdrop** with a soft ember and cyan glow
- 🎨 **Dark palette**: space black, plasma cyan, shell orange
- 📊 **Stats bar** above the prompt: turns, steps, tok/s, tokens, cache hit, context used, with hover details and a full report

## Install

```
claude plugin marketplace add Yad-Tazheh/claude-yad-theme
claude plugin install yad-theme@yad-theme
```

Restart the app. Turn off other theme or stats-bar mods first, or you get two bars.

## Use

| Command | Does |
|---|---|
| `/yad-theme` | Apply the theme to this session by hand |
| `/statsbar [show\|hide]` | Show or hide the stats bar |

Set the plugin's **Folder** option to keep the theme to one project. Empty = every session. The stats bar shows everywhere.

## Update

```
claude plugin marketplace update yad-theme
claude plugin update yad-theme@yad-theme
```

## Privacy

Reads the session folder (for the Folder option) and the session's own token counts (for the bar). Stores nothing outside the app, sends nothing anywhere.

## Credits + license

MIT. Theme based on [SpaceMolt/claude-code-theme](https://github.com/SpaceMolt/claude-code-theme) (MIT). Stats bar from [claude-session-stats](https://github.com/Yad-Tazheh/claude-session-stats). `hooks/make-colors.*` copied unchanged from Claude Code's plugin-authoring skill.
