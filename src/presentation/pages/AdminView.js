// src/presentation/pages/AdminView.js

import { Modal }    from '../components/Modal.js';
import { LinkCard } from '../components/LinkCard.js';

export class AdminView {
    #unsubs = [];

    constructor({ addLink, editLink, deleteLink, getLinks,
                    addCategory, editCategory, deleteCategory, getCategories,
                    updateCollection, getCollection, appState }) {
        this.uc = { addLink, editLink, deleteLink, getLinks,
                    addCategory, editCategory, deleteCategory, getCategories,
                    updateCollection, getCollection };
        this.state  = appState;
        this.modal  = new Modal();
        this.card   = new LinkCard();
    }

    render(container) {
        container.innerHTML = `
        <div class="app-shell">
            <nav class="admin-nav">
            <span class="admin-nav__title">[ POTALOKA ]</span>
            <a href="#/" class="btn btn-ghost btn-sm">← Public view</a>
            </nav>

            <div class="admin-tabs">
            <button class="admin-tab active" data-tab="links">Links</button>
            <button class="admin-tab"        data-tab="categories">Categories</button>
            <button class="admin-tab"        data-tab="collection">Collection</button>
            </div>

            <div data-panel="links">
            <div class="row-between" style="margin-bottom:16px;">
                <span class="section-title" style="margin:0;border:none;">Your Links</span>
                <button class="btn btn-primary btn-sm" id="btn-add-link">+ Add Link</button>
            </div>
            <div class="stack" id="link-list"></div>
            </div>

            <div data-panel="categories" style="display:none;">
            <div class="row-between" style="margin-bottom:16px;">
                <span class="section-title" style="margin:0;border:none;">Categories</span>
                <button class="btn btn-primary btn-sm" id="btn-add-cat">+ Add Category</button>
            </div>
            <div class="stack" id="cat-list"></div>
            </div>

            <div data-panel="collection" style="display:none;">
            <span class="section-title">Collection Info</span>
            <div id="collection-form"></div>
            </div>
        </div>
        `;

        this.#bindTabs(container);
        this.#bindLinks(container);
        this.#bindCategories(container);
        this.#bindCollection(container);
        this.#refreshAll();
    }

    teardown() {
        this.#unsubs.forEach(fn => fn());
        this.modal.close();
    }

    // ── Tabs ──────────────────────────────────────────────────────────────────

    #bindTabs(container) {
        container.querySelectorAll('.admin-tab').forEach(tab => {
        tab.onclick = () => {
            container.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            container.querySelectorAll('[data-panel]').forEach(p => {
            p.style.display = p.dataset.panel === tab.dataset.tab ? '' : 'none';
            });
        };
        });
    }

    // ── Links ─────────────────────────────────────────────────────────────────

    #bindLinks(container) {
        container.querySelector('#btn-add-link').onclick = () => this.#openLinkModal();

        const unsub = this.state.subscribe('links', () => this.#renderLinkList(container));
        this.#unsubs.push(unsub);
    }

    #renderLinkList(container) {
        const list       = container.querySelector('#link-list');
        const links      = this.state.get('links') ?? [];
        const categories = this.state.get('categories') ?? [];
        list.innerHTML   = '';

        if (links.length === 0) {
        list.innerHTML = '<p style="color:var(--color-text-muted);font-size:13px;">No links yet. Add one!</p>';
        return;
        }

        links.forEach(link => {
        const cat = categories.find(c => c.id === link.categoryId);
        const card = this.card.render({
            link,
            categoryName: cat?.name ?? null,
            onEdit:   l => this.#openLinkModal(l),
            onDelete: l => this.#confirmDeleteLink(l),
        });
        list.appendChild(card);
        });
    }

    #openLinkModal(existing = null) {
        const categories = this.state.get('categories') ?? [];
        const catOptions = categories.map(c =>
        `<option value="${c.id}" ${existing?.categoryId === c.id ? 'selected' : ''}>${c.name}</option>`
        ).join('');

        this.modal.open({
        title:        existing ? 'Edit Link' : 'Add Link',
        confirmLabel: existing ? 'Save Changes' : 'Add Link',
        contentHTML: `
            <div class="field">
            <label class="label">Name *</label>
            <input class="input" id="m-link-name" value="${existing?.name ?? ''}" placeholder="e.g. My GitHub" />
            <span class="field-error" id="m-link-name-err"></span>
            </div>
            <div class="field">
            <label class="label">URL *</label>
            <input class="input" id="m-link-url" value="${existing?.url ?? ''}" placeholder="https://..." />
            <span class="field-error" id="m-link-url-err"></span>
            </div>
            <div class="field">
            <label class="label">Description</label>
            <input class="input" id="m-link-desc" value="${existing?.description ?? ''}" placeholder="Optional short description" />
            </div>
            <div class="field">
            <label class="label">Category</label>
            <select class="input" id="m-link-cat">
                <option value="">— None —</option>
                ${catOptions}
            </select>
            </div>
        `,
        onConfirm: (overlay) => {
            const name       = overlay.querySelector('#m-link-name').value.trim();
            const url        = overlay.querySelector('#m-link-url').value.trim();
            const description = overlay.querySelector('#m-link-desc').value.trim();
            const categoryId = overlay.querySelector('#m-link-cat').value || null;

            // Clear errors
            overlay.querySelector('#m-link-name-err').textContent = '';
            overlay.querySelector('#m-link-url-err').textContent  = '';

            try {
            if (existing) {
                this.uc.editLink.execute(existing.id, { name, url, description, categoryId });
            } else {
                this.uc.addLink.execute({ name, url, description, categoryId });
            }
            this.#refreshLinks();
            this.modal.close();
            } catch (e) {
            if (e.field === 'name') overlay.querySelector('#m-link-name-err').textContent = e.message;
            if (e.field === 'url')  overlay.querySelector('#m-link-url-err').textContent  = e.message;
            }
        }
        });
    }

    #confirmDeleteLink(link) {
        this.modal.open({
        title:        'Delete Link',
        confirmLabel: 'Delete',
        dangerConfirm: true,
        contentHTML:  `<p>Delete <strong>${link.name}</strong>? This cannot be undone.</p>`,
        onConfirm: () => {
            this.uc.deleteLink.execute(link.id);
            this.#refreshLinks();
            this.modal.close();
        }
        });
    }

    // ── Categories ────────────────────────────────────────────────────────────

    #bindCategories(container) {
        container.querySelector('#btn-add-cat').onclick = () => this.#openCatModal();

        const unsub = this.state.subscribe('categories', () => this.#renderCatList(container));
        this.#unsubs.push(unsub);
    }

    #renderCatList(container) {
        const list       = container.querySelector('#cat-list');
        const categories = this.state.get('categories') ?? [];
        list.innerHTML   = '';

        if (categories.length === 0) {
        list.innerHTML = '<p style="color:var(--color-text-muted);font-size:13px;">No categories yet.</p>';
        return;
        }

        categories.forEach(cat => {
        const el = document.createElement('div');
        el.className = 'panel row-between';
        el.style.padding = '10px 16px';
        el.innerHTML = `
            <span style="font-weight:600;font-size:14px;">${cat.name}</span>
            <div class="row">
            <button class="btn btn-ghost btn-sm" data-action="edit">✎</button>
            <button class="btn btn-ghost btn-sm" data-action="delete">✕</button>
            </div>
        `;
        el.querySelector('[data-action="edit"]').onclick   = () => this.#openCatModal(cat);
        el.querySelector('[data-action="delete"]').onclick = () => this.#confirmDeleteCat(cat);
        list.appendChild(el);
        });
    }

    #openCatModal(existing = null) {
        this.modal.open({
        title:        existing ? 'Edit Category' : 'Add Category',
        confirmLabel: existing ? 'Save Changes' : 'Add Category',
        contentHTML: `
            <div class="field">
            <label class="label">Name *</label>
            <input class="input" id="m-cat-name" value="${existing?.name ?? ''}" placeholder="e.g. Dev Tools" />
            <span class="field-error" id="m-cat-name-err"></span>
            </div>
        `,
        onConfirm: (overlay) => {
            const name = overlay.querySelector('#m-cat-name').value.trim();
            overlay.querySelector('#m-cat-name-err').textContent = '';
            try {
            if (existing) {
                this.uc.editCategory.execute(existing.id, { name });
            } else {
                this.uc.addCategory.execute({ name });
            }
            this.#refreshCategories();
            this.modal.close();
            } catch (e) {
            overlay.querySelector('#m-cat-name-err').textContent = e.message;
            }
        }
        });
    }

    #confirmDeleteCat(cat) {
        this.modal.open({
        title:        'Delete Category',
        confirmLabel: 'Delete',
        dangerConfirm: true,
        contentHTML:  `<p>Delete <strong>${cat.name}</strong>? Links in this category will be unassigned.</p>`,
        onConfirm: () => {
            this.uc.deleteCategory.execute(cat.id);
            this.#refreshAll();
            this.modal.close();
        }
        });
    }

    // ── Collection ────────────────────────────────────────────────────────────

    #bindCollection(container) {
        const col = this.uc.getCollection.execute();
        const form = container.querySelector('#collection-form');

        form.innerHTML = `
        <div class="field">
            <label class="label">Collection Name *</label>
            <input class="input" id="col-name" value="${col.name}" />
            <span class="field-error" id="col-name-err"></span>
        </div>
        <div class="field">
            <label class="label">Author</label>
            <input class="input" id="col-author" value="${col.author}" placeholder="Your name" />
        </div>
        <div class="field">
            <label class="label">Image URL</label>
            <input class="input" id="col-image" value="${col.imageUrl}" placeholder="https://..." />
            <span class="field-error" id="col-image-err"></span>
        </div>
        <button class="btn btn-primary" id="col-save">Save Collection</button>
        <span id="col-success" style="margin-left:12px;font-size:13px;color:var(--color-success);display:none;">✓ Saved</span>
        `;

        form.querySelector('#col-save').onclick = () => {
        const name     = form.querySelector('#col-name').value.trim();
        const author   = form.querySelector('#col-author').value.trim();
        const imageUrl = form.querySelector('#col-image').value.trim();

        form.querySelector('#col-name-err').textContent  = '';
        form.querySelector('#col-image-err').textContent = '';

        try {
            this.uc.updateCollection.execute({ name, author, imageUrl });
            const msg = form.querySelector('#col-success');
            msg.style.display = 'inline';
            setTimeout(() => { msg.style.display = 'none'; }, 2000);
        } catch (e) {
            if (e.field === 'name')     form.querySelector('#col-name-err').textContent  = e.message;
            if (e.field === 'imageUrl') form.querySelector('#col-image-err').textContent = e.message;
        }
        };
    }

    // ── Refresh helpers ───────────────────────────────────────────────────────

    #refreshLinks() {
        this.state.set('links', this.uc.getLinks.execute());
    }

    #refreshCategories() {
        this.state.set('categories', this.uc.getCategories.execute());
    }

    #refreshAll() {
        this.#refreshCategories();
        this.#refreshLinks();
    }
}