# ⚡ Quick Start Guide

## Adding New Lore (Super Simple!)

### Step 1: Create Your Markdown File

Create a new `.md` file in the appropriate folder:

```bash
# For a character:
nano lore/people/elara-the-wise.md

# For a town:
nano lore/towns/shadowpeak.md

# For a historical event:
nano lore/history/war-of-the-seven.md
```

### Step 2: Write Your Content

```markdown
---
title: Elara the Wise
icon: 🧙‍♀️
role: Grand Sorceress
order: 1
---

Elara is the most powerful mage in the realm, known for her mastery
of both light and shadow magic.

## Early Life

Born in the village of Brightwater...

> "Magic is neither good nor evil - it is the wielder who makes that choice."
> — Elara the Wise
```

### Step 3: Run the Generator

```bash
python3 generate-lore-config.py
```

You'll see:
```
🔍 Scanning lore directories...
✓ Found 2 file(s) in history/
✓ Found 2 file(s) in people/  ← Your new file!
...
✓ Generated lore-config.js successfully!
```

### Step 4: Refresh Your Browser

Open `lore.html` and your new entry will appear automatically!

## That's It! 🎉

No editing configs, no touching HTML. Just:
1. **Create** a markdown file
2. **Run** the script
3. **Refresh** your browser

## Lore Folder Reference

| Folder | Use For |
|--------|---------|
| `lore/history/` | Major events, wars, ages, eras |
| `lore/people/` | Characters, heroes, villains |
| `lore/nations/` | Kingdoms, empires, countries |
| `lore/towns/` | Cities, villages, settlements |
| `lore/religions/` | Churches, cults, beliefs |
| `lore/factions/` | Orders, guilds, organizations |
| `lore/magic/` | Spells, magic schools, artifacts |
| `lore/regions/` | Geographic areas, territories (linked from map!) |

## Markdown Cheat Sheet

```markdown
## Header
Creates a section

**bold text**
Makes text bold

*italic text*
Makes text italic

> Quote
> — Attribution
Creates a blockquote

- List item
- Another item
Creates bullet points
```

## Control Display Order

Use the `order` field in frontmatter:

```markdown
---
title: The First Age
order: 1   ← This appears first
---
```

```markdown
---
title: The Second Age
order: 2   ← This appears second
---
```

Lower numbers = appears first!

---

**Need more help?** See [LORE-GUIDE.md](LORE-GUIDE.md) for detailed examples and advanced features.
