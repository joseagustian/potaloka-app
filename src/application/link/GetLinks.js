export class GetLinks {
    constructor(linkRepository) {
        this.repo = linkRepository;
    }

    // Returns all links, optionally filtered by category
    execute({ categoryId = null } = {}) {
        const all = this.repo.getAll();
        if (!categoryId) return all;
        return all.filter(l => l.categoryId === categoryId);
    }
}