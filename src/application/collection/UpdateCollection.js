import { Collection } from '../../domain/models/Collection.js';

export class UpdateCollection {
    constructor(collectionRepository) {
        this.repo = collectionRepository;
    }

    execute({ name, author, imageUrl }) {
        const current = this.repo.get() ?? new Collection({ name: 'My Collection' });

        const updated = new Collection({
        name:     name     ?? current.name,
        author:   author   ?? current.author,
        imageUrl: imageUrl ?? current.imageUrl,
        });

        this.repo.save(updated);
        return updated;
    }
}