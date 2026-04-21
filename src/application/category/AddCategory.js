import { Category } from '../../domain/models/Category.js';
import { DomainError } from '../../domain/errors/DomainError.js';

export class AddCategory {
    constructor(categoryRepository) {
        this.repo = categoryRepository;
    }

    execute({ name }) {
        // Prevent duplicate category names
        const duplicate = this.repo.getAll().find(
        c => c.name.toLowerCase() === name.trim().toLowerCase()
        );
        if (duplicate) throw new DomainError(`Category "${name}" already exists`);

        const category = new Category({ name });
        this.repo.save(category);
        return category;
    }
}