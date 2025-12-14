# 📜 Lore Management Guide

Welcome to your Dark Fantasy Website! This guide will show you how to easily add and manage lore content using simple markdown files.

## 🎯 Quick Start

**To add new lore:**
1. Create a new `.md` file in the appropriate `lore/` subfolder
2. Run `python3 generate-lore-config.py` to auto-detect all files
3. Refresh your website - that's it!

**The lore page automatically shows ALL markdown files in your lore folders!**

## 📁 Folder Structure

```
lore/
├── history/        - Major historical events and eras
├── people/         - Important characters and figures
├── nations/        - Kingdoms, empires, and countries
├── towns/          - Cities, villages, and settlements
├── religions/      - Faiths, churches, and belief systems
├── factions/       - Organizations, orders, and groups
├── magic/          - Magic systems, spells, and arcane lore
└── regions/        - Geographic areas and territories (⭐ linked from interactive map!)
```

## ✍️ Creating a Lore Entry

### Step 1: Create a Markdown File

Create a new `.md` file in the appropriate folder. For example:
- `lore/people/elara-the-wise.md`
- `lore/towns/blackstone-keep.md`
- `lore/religions/cult-of-the-void.md`

### Step 2: Add Frontmatter

At the top of your file, add metadata between `---` markers:

```markdown
---
title: Your Entry Title
icon: 🔥
era: Optional subtitle (for history)
role: Optional subtitle (for people)
status: Optional subtitle (for nations/towns)
alignment: Optional subtitle (for religions/factions)
order: 1
---

Your content starts here...
```

**Frontmatter Fields:**
- `title` - The main title of your entry (required)
- `icon` - An emoji to represent the entry (optional, defaults to 📖)
- `order` - Number to control display order (optional, lower numbers appear first)
- Additional fields like `era`, `role`, `status`, `alignment` appear as subtitles

### Step 3: Write Your Content

Use standard markdown formatting:

```markdown
## Headers for sections

Regular paragraphs of text go here.

> Quote blocks look like this
> — Attribution

**Bold text** and *italic text*

- Bullet point lists
- Another item
- One more

### Smaller headers for subsections
```

### Step 4: Generate Config

Run the auto-discovery script to detect all your lore files:

```bash
python3 generate-lore-config.py
```

This scans all your lore folders and automatically updates the configuration!

### Step 5: Refresh and View!

Open `lore.html` in your browser and your new content will automatically appear!

## 📝 Complete Examples

### Example 1: Historical Event

**File:** `lore/history/the-great-war.md`

```markdown
---
title: The Great War
icon: ⚔️
era: Year 1247-1252
order: 2
---

A devastating conflict that reshaped the political landscape of the realm.

## The Spark

The war began when the Kingdom of Northmere refused to pay tribute to the Dragon Lords...

> "In war, truth is the first casualty."
> — General Valdris

## Major Battles

- **Battle of Crimson Fields** - 50,000 died in a single day
- **Siege of Irongate** - Lasted three years
- **The Final Stand** - Where the war ended

## Aftermath

The kingdoms were left weakened, setting the stage for the Sundering centuries later.
```

### Example 2: Character

**File:** `lore/people/elara-shadowmend.md`

```markdown
---
title: Elara Shadowmend
icon: 🌙
role: Master Healer and Shadow Mage
status: Alive
order: 1
---

Elara walks the dangerous line between light and shadow magic, using forbidden knowledge to heal the unhealable.

## Background

Born in the slums of Ironhearth, Elara witnessed her family die from plague. Traditional healers could do nothing. In desperation, she turned to shadow magic.

## Powers

- **Shadow Healing** - Can heal wounds thought impossible
- **Life Drain** - Absorbs vitality from the dying to save others
- **Void Step** - Teleport through shadows

## Current Activities

Runs a hidden clinic in Ironhearth's underbelly. The Lightbearers want her arrested, but the desperate seek her aid.

> "I've seen death. I've touched it. And I've learned how to push it back."
> — Elara Shadowmend
```

### Example 3: Town

**File:** `lore/towns/ravenhollow.md`

```markdown
---
title: Ravenhollow
icon: 🏚️
nation: Independent
population: 800
status: Haunted
order: 3
---

A cursed village where the dead don't stay buried.

## Location

Deep in Thornhaven Forest, three days' ride from Ironhearth.

## The Curse

Ten years ago, a necromancer performed a ritual in the town square. He was stopped, but his magic lingers. Now, every full moon, the dead rise.

## Daily Life

During the day, Ravenhollow seems normal. Farmers tend fields, merchants sell goods. But when night falls, residents lock themselves inside.

### The Night Watch

Volunteers patrol during full moons, putting down the risen dead. It's a grim duty, especially when you recognize the faces.

## Why Stay?

The land is fertile, and the forest provides good hunting. Plus, many families have been here for generations. They refuse to let a curse drive them away.
```

### Example 4: Religion

**File:** `lore/religions/keepers-of-balance.md`

```markdown
---
title: The Keepers of Balance
icon: ⚖️
deity: None (Philosophy-based)
alignment: True Neutral
status: Growing Influence
order: 2
---

The Keepers believe that light and shadow must exist in equilibrium. Destroying one would doom the other.

## Core Beliefs

- Neither light nor dark is inherently good or evil
- The Sundering happened because balance was broken
- Restoration requires accepting both forces
- Extremism in any direction leads to catastrophe

## Practices

### The Balance Meditation
Practitioners sit at twilight, one hand in light, one in shadow, seeking inner harmony.

### The Gray Path
Members refuse to take absolute sides in conflicts, instead seeking compromise.

## Organization

No central authority exists. Keepers recognize each other by a gray pendant with a white and black circle.

## Controversy

Both the Church of Luminos and the Obsidian Covenant consider the Keepers heretics. The Lightbearers have been known to attack them.

Yet their message resonates with those tired of endless war between light and shadow.
```

## 🎨 Supported Markdown Features

- `# Headers` → Creates section titles
- `**bold**` → **Bold text**
- `*italic*` → *Italic text*
- `> Quote` → Blockquote styling
- `- List item` → Bullet lists
- Regular paragraphs

## 🎯 Tips for Great Lore

1. **Use the order field** - Control which entries appear first
2. **Choose expressive icons** - They make scanning easier
3. **Include quotes** - They add flavor and immersion
4. **Break up long text** - Use headers to create sections
5. **Cross-reference** - Mention other lore entries to build connections
6. **Stay consistent** - Match the tone and style of existing lore

## 🔧 Adding New Categories

Want a new category like `artifacts` or `creatures`?

1. Create the folder: `mkdir lore/artifacts`
2. Edit `generate-lore-config.py` and add to the `CATEGORIES` list:
```python
CATEGORIES = ['history', 'people', 'nations', 'towns', 'religions', 'factions', 'magic', 'artifacts']
```

3. Add display config in the script's category definitions:
```python
# Inside generate_config_file function
'artifacts': {
    'title': 'Legendary Artifacts',
    'icon': '⚔️',
    'description': 'Objects of power that shaped history'
}
```

4. Run `python3 generate-lore-config.py` to update

## 🐛 Troubleshooting

**Lore not showing up?**
- Did you run `python3 generate-lore-config.py` after creating the file?
- Check that `lore-config.js` was updated
- Verify the file is in the correct folder
- Make sure the frontmatter is properly formatted (starts and ends with `---`)

**Formatting looks wrong?**
- Check your markdown syntax
- Ensure there's a blank line between paragraphs
- Verify quotes start with `>`

**Console errors?**
- Open browser dev tools (F12) and check the Console tab
- File path errors usually mean the filename in `lore-loader.js` doesn't match the actual file

## 🎉 That's It!

You can now easily manage all your lore content using simple markdown files. No HTML knowledge required!

Just create a file, add it to the config, and watch your world grow.

---

*May your tales be dark and your legends eternal...*
