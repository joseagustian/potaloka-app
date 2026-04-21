// src/presentation/components/LinkCard.js

export class LinkCard {
    /**
     * @param {object} opts
     * @param {import('../../../src/domain/models/Link.js').Link} opts.link
     * @param {string|null} opts.categoryName
     * @param {function} opts.onEdit
     * @param {function} opts.onDelete
     */
    render({ link, categoryName = null, onEdit, onDelete }) {
        const el = document.createElement('div');
        el.className = 'link-card panel row-between';
        el.dataset.id = link.id;

        const favicon = `https://www.google.com/s2/favicons?domain=${new URL(link.url).hostname}&sz=32`;

        el.innerHTML = `
        <div class="link-card__left row">
            <img class="link-card__favicon" src="${favicon}" alt="" width="20" height="20"
                onerror="this.style.display='none'" />
            <div class="link-card__info">
            <div class="link-card__name">${this.#escape(link.name)}</div>
            ${link.description
                ? `<div class="link-card__desc">${this.#escape(link.description)}</div>`
                : ''}
            ${categoryName
                ? `<span class="category-badge">${this.#escape(categoryName)}</span>`
                : ''}
            </div>
        </div>
        <div class="link-card__actions row">
            <button class="btn btn-ghost btn-sm" data-action="edit"   title="Edit">✎</button>
            <button class="btn btn-ghost btn-sm" data-action="delete" title="Delete">✕</button>
        </div>
        `;

        el.querySelector('[data-action="edit"]').onclick   = () => onEdit(link);
        el.querySelector('[data-action="delete"]').onclick = () => onDelete(link);

        return el;
    }

    #escape(str) {
        return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }
}