// src/data/repositories/CollectionRepository.js

export class CollectionRepository {
    /** @returns {import('../../domain/models/Collection.js').Collection|null} */
    get()                { throw new Error('CollectionRepository.get() not implemented'); }

    /** @param {import('../../domain/models/Collection.js').Collection} collection */
    save(collection)     { throw new Error('CollectionRepository.save() not implemented'); }
}