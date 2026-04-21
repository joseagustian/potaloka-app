import { DomainError } from '../../domain/errors/DomainError.js';
import { EditLink } from '../link/EditLink.js';

export class DeleteCategory {
    constructor(categoryRepository, linkRepository) {
        this.categoryRepo = categoryRepository;
        this.linkRepo     = linkRepository;
    }

    execute(id) {
        const existing = this.categoryRepo.getById(id);
        if (!existing) throw new DomainError(`Category with id "${id}" not found`);

        // Unassign all links belonging to this category
        const affectedLinks = this.linkRepo.getAll().filter(l => l.categoryId === id);
        const editLink = new EditLink(this.linkRepo);
        affectedLinks.forEach(link => editLink.execute(link.id, { categoryId: null }));

        this.categoryRepo.delete(id);
    }
}