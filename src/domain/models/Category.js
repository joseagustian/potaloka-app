// src/domain/models/Category.js

import { ValidationError } from '../errors/DomainError.js';

export class Category {
    constructor({ id, name, createdAt } = {}) {
        this.#validate({ name });

        this.id        = id ?? crypto.randomUUID();
        this.name      = name.trim();
        this.createdAt = createdAt ?? Date.now();
    }

    #validate({ name }) {
        if (!name || name.trim() === '')
        throw new ValidationError('name', 'Category name is required');

        if (name.trim().length > 50)
        throw new ValidationError('name', 'Category name must be 50 characters or less');
    }

    toJSON() {
        return {
        id:        this.id,
        name:      this.name,
        createdAt: this.createdAt,
        };
    }

    static fromJSON(data) {
        return new Category(data);
    }
}