// src/domain/models/Collection.js

import { ValidationError } from '../errors/DomainError.js';

export class Collection {
    constructor({ name = 'My Collection', author = '', imageUrl = '' } = {}) {
        this.#validate({ name, imageUrl });

        this.name      = name.trim();
        this.author    = author.trim();
        this.imageUrl  = imageUrl.trim();
    }

    #validate({ name, imageUrl }) {
        if (!name || name.trim() === '')
        throw new ValidationError('name', 'Collection name is required');

        if (imageUrl && imageUrl.trim() !== '' && !Collection.#isValidUrl(imageUrl.trim()))
        throw new ValidationError('imageUrl', 'Image URL must be a valid URL');
    }

    static #isValidUrl(url) {
        try {
        new URL(url);
        return true;
        } catch {
        return false;
        }
    }

    toJSON() {
        return {
        name:     this.name,
        author:   this.author,
        imageUrl: this.imageUrl,
        };
    }

    static fromJSON(data) {
        return new Collection(data);
    }
}