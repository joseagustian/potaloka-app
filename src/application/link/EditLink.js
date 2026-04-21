import { Link } from '../../domain/models/Link.js';
import { DomainError } from '../../domain/errors/DomainError.js';

export class EditLink {
    constructor(linkRepository) {
        this.repo = linkRepository;
    }

    execute(id, { name, url, description, categoryId }) {
        const existing = this.repo.getById(id);
        if (!existing) throw new DomainError(`Link with id "${id}" not found`);

        const updated = new Link({
        id,
        name:        name        ?? existing.name,
        url:         url         ?? existing.url,
        description: description ?? existing.description,
        categoryId:  categoryId  !== undefined ? categoryId : existing.categoryId,
        createdAt:   existing.createdAt,  // preserve original timestamp
        });

        this.repo.save(updated);
        return updated;
    }
}