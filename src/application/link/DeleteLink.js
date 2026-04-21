import { DomainError } from '../../domain/errors/DomainError.js';

export class DeleteLink {
    constructor(linkRepository) {
        this.repo = linkRepository;
    }

    execute(id) {
        const existing = this.repo.getById(id);
        if (!existing) throw new DomainError(`Link with id "${id}" not found`);
        this.repo.delete(id);
    }
}