// Lore Loader - Dynamically loads markdown lore files
// Add new lore by simply creating a new .md file in the appropriate lore/ subfolder!

// Configuration: Define which lore files to load
const loreConfig = {
    history: [
        'age-of-creation.md',
        'the-sundering.md'
    ],
    people: [
        'malachar.md'
    ],
    nations: [
        'aurelius.md'
    ],
    towns: [
        'ironhearth.md'
    ],
    religions: [
        'church-of-luminos.md'
    ],
    factions: [
        'the-lightbearers.md'
    ],
    magic: [
        'shadow-magic.md'
    ]
};

// Category display configuration
const categoryConfig = {
    history: {
        title: 'Chronicles of Time',
        icon: '📜',
        description: 'The great ages and pivotal events that shaped our world'
    },
    people: {
        title: 'Legendary Figures',
        icon: '👤',
        description: 'Heroes, villains, and those who changed the course of history'
    },
    nations: {
        title: 'Kingdoms & Nations',
        icon: '👑',
        description: 'The great powers that once ruled and those that still endure'
    },
    towns: {
        title: 'Cities & Settlements',
        icon: '🏰',
        description: 'The bastions of civilization in a world of darkness'
    },
    religions: {
        title: 'Faiths & Beliefs',
        icon: '⛪',
        description: 'The gods, churches, and spiritual forces that guide the faithful'
    },
    factions: {
        title: 'Orders & Organizations',
        icon: '⚔️',
        description: 'Groups united by common purpose in these dark times'
    },
    magic: {
        title: 'The Arcane Arts',
        icon: '🔮',
        description: 'The mysterious forces and schools of magic that permeate reality'
    }
};

// Parse frontmatter from markdown
function parseFrontmatter(content) {
    const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
    const match = content.match(frontmatterRegex);

    if (!match) {
        return { metadata: {}, content: content };
    }

    const frontmatterText = match[1];
    const markdownContent = match[2];

    const metadata = {};
    frontmatterText.split('\n').forEach(line => {
        const colonIndex = line.indexOf(':');
        if (colonIndex > -1) {
            const key = line.substring(0, colonIndex).trim();
            const value = line.substring(colonIndex + 1).trim();
            metadata[key] = value;
        }
    });

    return { metadata, content: markdownContent };
}

// Simple markdown parser (converts common markdown to HTML)
function parseMarkdown(text) {
    // Headers
    text = text.replace(/^### (.*$)/gim, '<h5>$1</h5>');
    text = text.replace(/^## (.*$)/gim, '<h4>$1</h4>');
    text = text.replace(/^# (.*$)/gim, '<h3>$1</h3>');

    // Bold
    text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    // Italic
    text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');

    // Blockquotes
    text = text.replace(/^> (.+$)/gim, '<blockquote class="lore-quote">$1</blockquote>');

    // Unordered lists
    text = text.replace(/^\- (.+$)/gim, '<li>$1</li>');
    text = text.replace(/(<li>.*<\/li>)/s, '<ul class="kingdom-list">$1</ul>');

    // Paragraphs
    text = text.split('\n\n').map(para => {
        para = para.trim();
        if (para && !para.startsWith('<')) {
            return '<p>' + para + '</p>';
        }
        return para;
    }).join('\n');

    // Line breaks
    text = text.replace(/\n/g, '<br>');

    return text;
}

// Load a single lore file
async function loadLoreFile(category, filename) {
    try {
        const response = await fetch(`lore/${category}/${filename}`);
        if (!response.ok) {
            console.error(`Failed to load ${category}/${filename}`);
            return null;
        }

        const content = await response.text();
        const { metadata, content: markdownContent } = parseFrontmatter(content);
        const htmlContent = parseMarkdown(markdownContent);

        return {
            category,
            filename,
            metadata,
            content: htmlContent
        };
    } catch (error) {
        console.error(`Error loading ${category}/${filename}:`, error);
        return null;
    }
}

// Create HTML for a lore entry
function createLoreEntryHTML(loreData) {
    const { metadata, content } = loreData;

    const icon = metadata.icon || '📖';
    const title = metadata.title || 'Untitled';
    const subtitle = metadata.era || metadata.role || metadata.status || metadata.alignment || '';

    return `
        <div class="lore-entry">
            <div class="lore-header">
                <span class="lore-icon">${icon}</span>
                <h3>${title}</h3>
                ${subtitle ? `<span class="lore-date">${subtitle}</span>` : ''}
            </div>
            <div class="lore-body">
                ${content}
            </div>
        </div>
    `;
}

// Create category section HTML
function createCategoryHTML(category, entries) {
    const config = categoryConfig[category];
    if (!config) return '';

    // Sort entries by order if specified
    entries.sort((a, b) => {
        const orderA = parseInt(a.metadata.order) || 999;
        const orderB = parseInt(b.metadata.order) || 999;
        return orderA - orderB;
    });

    const entriesHTML = entries.map(createLoreEntryHTML).join('\n');

    return `
        <section class="lore-category">
            <div class="category-header">
                <span class="category-icon">${config.icon}</span>
                <h2 class="category-title">${config.title}</h2>
            </div>
            <p class="category-description">${config.description}</p>
            ${entriesHTML}
        </section>
    `;
}

// Load all lore and render
async function loadAllLore() {
    const loreContainer = document.getElementById('lore-container');

    if (!loreContainer) {
        console.error('Lore container not found!');
        return;
    }

    // Show loading message
    loreContainer.innerHTML = '<div class="loading-message"><p>Loading the ancient texts...</p></div>';

    try {
        // Load all lore files
        const allLorePromises = [];

        for (const [category, files] of Object.entries(loreConfig)) {
            files.forEach(filename => {
                allLorePromises.push(loadLoreFile(category, filename));
            });
        }

        const allLore = await Promise.all(allLorePromises);
        const validLore = allLore.filter(item => item !== null);

        // Group by category
        const loreByCategory = {};
        validLore.forEach(lore => {
            if (!loreByCategory[lore.category]) {
                loreByCategory[lore.category] = [];
            }
            loreByCategory[lore.category].push(lore);
        });

        // Generate HTML for each category in the order defined in categoryConfig
        let html = '';
        for (const category of Object.keys(categoryConfig)) {
            if (loreByCategory[category] && loreByCategory[category].length > 0) {
                html += createCategoryHTML(category, loreByCategory[category]);
            }
        }

        loreContainer.innerHTML = html;

    } catch (error) {
        console.error('Error loading lore:', error);
        loreContainer.innerHTML = '<div class="error-message"><p>Failed to load lore. Please check the console for errors.</p></div>';
    }
}

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAllLore);
} else {
    loadAllLore();
}
