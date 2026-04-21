export class GetCategories {
    constructor(categoryRepository) {
        this.repo = categoryRepository;
    }

    execute() {
        return this.repo.getAll();
    }
}