# ⚔️ Dark Fantasy Website

A dark fantasy themed website with dynamic lore management, Discord integration, and an interactive world map.

## 🌟 Features

- **Front Page** - Discord community integration with access instructions
- **Lore System** - Markdown-based lore management (see [LORE-GUIDE.md](LORE-GUIDE.md))
- **World Map** - Interactive SVG map with detailed region information
- **Dark Fantasy Theme** - Gothic fonts, atmospheric styling, and immersive design

## 📁 Project Structure

```
Dark-fantasy-website/
├── index.html          # Front page with Discord integration
├── lore.html          # Dynamic lore page
├── map.html           # Interactive world map
├── styles.css         # Dark fantasy styling
├── lore-loader.js     # Markdown lore loading system
├── lore/              # Lore content (markdown files)
│   ├── history/       # Historical events
│   ├── people/        # Characters
│   ├── nations/       # Kingdoms and nations
│   ├── towns/         # Settlements
│   ├── religions/     # Faiths and beliefs
│   ├── factions/      # Organizations
│   └── magic/         # Magic systems
├── LORE-GUIDE.md      # Complete guide for managing lore
└── README.md          # This file
```

## 🚀 Quick Start

### 🌐 Running Locally (Important!)

You **cannot** open the HTML files directly from your file system due to browser CORS restrictions. You need to run a local web server:

**Option 1: Use the provided script (Easiest)**

Linux/Mac:
```bash
./start-server.sh
```

Windows:
```
start-server.bat
```

Then open http://localhost:8000 in your browser.

**Option 2: Manual Python server**

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option 3: Using Node.js**

```bash
npx http-server -p 8000
```

**Option 4: VS Code Live Server**

Install the "Live Server" extension and click "Go Live" in the bottom right.

---

### ⚙️ Configuration

1. **Update Discord Link**
   - Open `index.html`
   - Find line 75 and replace `#` with your Discord invite URL

2. **Add Lore Content**
   - See [LORE-GUIDE.md](LORE-GUIDE.md) for complete instructions
   - Create `.md` files in `lore/` subfolders
   - Run `python3 generate-lore-config.py` to update

3. **Customize**
   - Edit colors in `styles.css` (see CSS variables at top)
   - Modify world map regions in `map.html`
   - Update site name in headers across all pages

## 📜 Adding Lore (Quick Version)

1. Create a file: `lore/people/your-character.md`
2. Add frontmatter and content:
```markdown
---
title: Character Name
icon: 🔥
role: Their Role
order: 1
---

Your character's story here...
```
3. Run the generator:
```bash
python3 generate-lore-config.py
```
4. Refresh your browser!

**The system automatically discovers all markdown files in your lore folders!**

**For detailed instructions, see [LORE-GUIDE.md](LORE-GUIDE.md)**

## 🎨 Customization

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-bg: #0a0a0a;
    --accent-gold: #8b7355;
    --accent-red: #8b0000;
    /* ... more variables */
}
```

### Add New Lore Categories
1. Create folder: `lore/creatures/`
2. Add to `loreConfig` in `lore-loader.js`
3. Add to `categoryConfig` with title, icon, and description

### Modify World Map
Edit the SVG in `map.html` or replace with your own map image.

## 🌐 Deployment

This is a static website. Deploy to:
- **GitHub Pages** - Free hosting for static sites
- **Netlify** - Drag and drop deployment
- **Vercel** - Automatic deployment from Git
- Any web server that can serve HTML files

## 📝 License

Customize as needed for your dark fantasy community!

## 🛠️ Technologies Used

- Pure HTML, CSS, and JavaScript (no frameworks)
- Markdown for content management
- SVG for interactive map
- Google Fonts (Cinzel, Crimson Text, MedievalSharp)

---

*Where darkness meets destiny...*
