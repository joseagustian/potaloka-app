// src/presentation/pages/PublicView.js

export class PublicView {
    constructor({ getLinks, getCategories, getCollection }) {
        this.uc = { getLinks, getCategories, getCollection };
    }

    render(container) {
        const collection = this.uc.getCollection.execute();
        const links      = this.uc.getLinks.execute();
        const categories = this.uc.getCategories.execute();

        container.innerHTML = `
        <div class="app-shell public-shell">

            <!-- Header -->
            <header class="public-header">
            ${collection.imageUrl ? `
                <img class="public-avatar" src="${collection.imageUrl}"
                    alt="${this.#escape(collection.name)}"
                    onerror="this.style.display='none'" />
            ` : `
                <div class="public-avatar public-avatar--placeholder">
                ${this.#escape(collection.name).charAt(0).toUpperCase()}
                </div>
            `}
            <h1 class="public-title">${this.#escape(collection.name)}</h1>
            ${collection.author
                ? `<p class="public-author">by ${this.#escape(collection.author)}</p>`
                : ''}
            </header>

            <!-- Category filter -->
            ${categories.length > 0 ? `
            <div class="category-filter" id="cat-filter">
                <button class="cat-pill active" data-cat="">All</button>
                ${categories.map(c => `
                <button class="cat-pill" data-cat="${c.id}">${this.#escape(c.name)}</button>
                `).join('')}
            </div>
            ` : ''}

            <!-- Link list -->
            <div class="stack" id="public-link-list"></div>

            <!-- Footer -->
            <footer class="public-footer">
            <a href="#/admin" class="btn btn-ghost btn-sm">⚙ Manage</a>
            </footer>

        </div>
        `;

        this.#renderLinks(container, links, categories, null);
        this.#bindFilter(container, links, categories);
    }

    #renderLinks(container, links, categories, activeCatId) {
        const list    = container.querySelector('#public-link-list');
        const filtered = activeCatId
        ? links.filter(l => l.categoryId === activeCatId)
        : links;

        list.innerHTML = '';

        if (filtered.length === 0) {
        list.innerHTML = `
            <p style="text-align:center;color:var(--color-text-muted);font-size:13px;padding:32px 0;">
            No links here yet.
            </p>`;
        return;
        }

        filtered.forEach(link => {
        const cat     = categories.find(c => c.id === link.categoryId);
        const favicon = `https://www.google.com/s2/favicons?domain=${new URL(link.url).hostname}&sz=32`;

        const el = document.createElement('a');
        el.href      = link.url;
        el.target    = '_blank';
        el.rel       = 'noopener noreferrer';
        el.className = 'public-link-card panel';
        el.innerHTML = `
            <div class="row" style="gap:12px;align-items:center;">
            <img src="${favicon}" alt="" width="20" height="20"
                onerror="this.style.display='none'" style="flex-shrink:0;border-radius:2px;" />
            <div style="min-width:0;flex:1;">
                <div class="public-link-name">${this.#escape(link.name)}</div>
                ${link.description
                ? `<div class="public-link-desc">${this.#escape(link.description)}</div>`
                : ''}
            </div>
            ${cat ? `<span class="category-badge">${this.#escape(cat.name)}</span>` : ''}
            <span class="public-link-arrow">→</span>
            </div>
        `;
        list.appendChild(el);
        });
    }

    #bindFilter(container, links, categories) {
        const filter = container.querySelector('#cat-filter');
        if (!filter) return;

        filter.querySelectorAll('.cat-pill').forEach(pill => {
        pill.onclick = () => {
            filter.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            this.#renderLinks(container, links, categories, pill.dataset.cat || null);
        };
        });
    }

    #escape(str = '') {
        return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }
}