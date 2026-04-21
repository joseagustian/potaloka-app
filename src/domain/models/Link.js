// src/domain/models/Link.js

import { ValidationError } from '../errors/DomainError.js';

export class Link {
    constructor({ id, name, url, description = '', categoryId = null, createdAt } = {}) {
        this.#validate({ name, url });

        this.id          = id ?? crypto.randomUUID();
        this.name        = name.trim();
        this.url         = url.trim();
        this.description = description.trim();
        this.categoryId  = categoryId;
        this.createdAt   = createdAt ?? Date.now();
    }

    #validate({ name, url }) {
        if (!name || name.trim() === '')
        throw new ValidationError('name', 'Link name is required');

        if (!url || url.trim() === '')
        throw new ValidationError('url', 'Link URL is required');

        if (!Link.#isValidUrl(url.trim()))
        throw new ValidationError('url', 'Link URL must be a valid URL');
    }

    static #isValidUrl(url) {
        try {
        new URL(url);
        return true;
        } catch {
        return false;
        }
    }

    // Returns a plain object — safe to serialize to JSON / localStorage
    toJSON() {
        return {
        id:          this.id,
        name:        this.name,
        url:         this.url,
        description: this.description,
        categoryId:  this.categoryId,
        createdAt:   this.createdAt,
        };
    }

    // Reconstructs a Link instance from a plain stored object
    static fromJSON(data) {
        return new Link(data);
    }
}