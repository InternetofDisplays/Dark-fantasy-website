# Regions - Map Integration

Regions in this folder are special! They're automatically linked from the interactive world map.

## How It Works

1. **Create a region markdown file** in this folder
2. **Add a `region_id` field** in the frontmatter
3. **Run the generator** script
4. **Your region appears on the map page** automatically!

## Linking from the Map

When users click a region on the interactive map (map.html), they're taken directly to the lore page with that region's details.

### Example Region File

```markdown
---
title: The Mystic Mountains
icon: ⛰️
danger: High Danger
climate: Alpine, Harsh
population: ~500 (Mountain Clans)
order: 1
region_id: mystic-mountains
---

The Mystic Mountains rise from the eastern edge of the realm, their peaks shrouded in eternal mist...

## Geography

The mountain range stretches for hundreds of miles...

## Inhabitants

Hardy clans who've adapted to the brutal conditions...
```

## The `region_id` Field

The `region_id` must match the `data-region` attribute in the map SVG. This creates the link between the map and the lore page.

For the 8 default regions:
- `blighted` - The Blighted Wastelands
- `aurelius` - Aurelius Ruins
- `thornhaven` - Thornhaven Forest
- `spires` - The Crystalline Spires
- `noctis` - Noctis Veil
- `shadowmere` - Shadowmere
- `iron` - The Iron Bastions
- `coast` - The Whispering Coast

## Adding More Regions

To add a new region to the map:

1. **Create the markdown file** with a unique `region_id`
2. **Edit map.html** and add your region to the SVG
3. **Add a region card** in the regions detail section
4. **Run the generator** to update the config

The region will now be clickable on the map and link to its full lore!

---

This integration makes exploring your world intuitive and immersive. Players click the map, read the lore, and dive deep into your world's geography.
