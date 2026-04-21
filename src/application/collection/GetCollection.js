import { Collection } from '../../domain/models/Collection.js';

export class GetCollection {
    constructor(collectionRepository) {
        this.repo = collectionRepository;
    }

    // Returns stored collection, or a default if none exists yet
    execute() {
        return this.repo.get() ?? new Collection({ name: 'My Collection' });
    }
}