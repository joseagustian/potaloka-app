// src/presentation/components/Modal.js

export class Modal {
    #overlay = null;

    open({ title, contentHTML, onConfirm, confirmLabel = 'Save', dangerConfirm = false }) {
        this.close(); // ensure no duplicate

        this.#overlay = document.createElement('div');
        this.#overlay.className = 'modal-overlay';
        this.#overlay.innerHTML = `
        <div class="modal-box panel">
            <div class="row-between modal-header">
            <span class="section-title" style="margin:0;border:none;">${title}</span>
            <button class="btn btn-ghost btn-sm modal-close">✕</button>
            </div>
            <div class="modal-body">${contentHTML}</div>
            <div class="row modal-footer" style="justify-content:flex-end;gap:8px;margin-top:16px;">
            <button class="btn modal-cancel">Cancel</button>
            <button class="btn ${dangerConfirm ? 'btn-danger' : 'btn-primary'} modal-confirm">
                ${confirmLabel}
            </button>
            </div>
        </div>
        `;

        this.#overlay.querySelector('.modal-close').onclick  = () => this.close();
        this.#overlay.querySelector('.modal-cancel').onclick = () => this.close();
        this.#overlay.querySelector('.modal-confirm').onclick = () => onConfirm(this.#overlay);
        this.#overlay.addEventListener('click', e => {
        if (e.target === this.#overlay) this.close();
        });

        document.body.appendChild(this.#overlay);
    }

    close() {
        this.#overlay?.remove();
        this.#overlay = null;
    }
}