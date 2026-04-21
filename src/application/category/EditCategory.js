import { Category } from '../../domain/models/Category.js';
import { DomainError } from '../../domain/errors/DomainError.js';

export class EditCategory {
    constructor(categoryRepository) {
        this.repo = categoryRepository;
    }

    execute(id, { name }) {
        const existing = this.repo.getById(id);
        if (!existing) throw new DomainError(`Category with id "${id}" not found`);

        const duplicate = this.repo.getAll().find(
        c => c.id !== id && c.name.toLowerCase() === name.trim().toLowerCase()
        );
        if (duplicate) throw new DomainError(`Category "${name}" already exists`);

        const updated = new Category({ id, name, createdAt: existing.createdAt });
        this.repo.save(updated);
        return updated;
    }
}