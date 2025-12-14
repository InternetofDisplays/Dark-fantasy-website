# 🌐 Running Your Website Locally

Your dark fantasy website uses JavaScript to load markdown files dynamically. Because of browser security (CORS policy), you **cannot** simply open the HTML files directly from your file system.

You **must** run a local web server.

## ❌ This Won't Work

```
❌ Opening index.html directly in your browser
❌ file:///path/to/Dark-fantasy-website/index.html
```

You'll see errors like:
- `Access to fetch has been blocked by CORS policy`
- `net::ERR_FAILED`

## ✅ Use One of These Methods

### Method 1: Use the Provided Scripts (Easiest!)

I've created simple scripts for you:

**Linux/Mac:**
```bash
./start-server.sh
```

**Windows:**
```
start-server.bat
```

Just double-click or run from terminal, then open **http://localhost:8000** in your browser.

---

### Method 2: Python Built-in Server

Python comes pre-installed on most systems.

**Python 3:**
```bash
python3 -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

Then open: **http://localhost:8000**

---

### Method 3: Node.js http-server

If you have Node.js installed:

```bash
# Install globally (once)
npm install -g http-server

# Run the server
http-server -p 8000
```

Or use npx (no installation):
```bash
npx http-server -p 8000
```

Then open: **http://localhost:8000**

---

### Method 4: VS Code Live Server Extension

If you use Visual Studio Code:

1. Install the "Live Server" extension by Ritwick Dey
2. Right-click on `index.html`
3. Click "Open with Live Server"

The page will open automatically in your browser!

---

### Method 5: PHP Built-in Server

If you have PHP installed:

```bash
php -S localhost:8000
```

Then open: **http://localhost:8000**

---

## 🎯 Which URLs to Use

Once your server is running on port 8000:

- **Front Page:** http://localhost:8000/index.html
- **Lore Page:** http://localhost:8000/lore.html
- **Map Page:** http://localhost:8000/map.html

## 🛑 Stopping the Server

Press **Ctrl+C** in the terminal where the server is running.

## 🔍 Troubleshooting

**Port already in use?**

If port 8000 is already taken, use a different port:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080

**Can't find Python?**

Download and install from: https://www.python.org/downloads/

Make sure to check "Add Python to PATH" during installation (Windows).

**Still seeing errors?**

1. Make sure you're accessing via `http://localhost:8000`, not `file://`
2. Check that all files are in the same directory
3. Run `python3 generate-lore-config.py` to ensure lore-config.js exists
4. Check the browser console (F12) for specific errors

---

## 📦 For Production Deployment

When you're ready to deploy to a real website:

- **GitHub Pages:** Free hosting for static sites
- **Netlify:** Drag and drop deployment
- **Vercel:** Automatic deployment from Git
- **Any web host:** Upload all files via FTP

These services handle the server for you, so users can access your site normally!

---

*Happy developing! May your local server run smoothly and your lore load swiftly.* ⚔️
