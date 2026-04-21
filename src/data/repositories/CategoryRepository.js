// src/data/repositories/CategoryRepository.js

export class CategoryRepository {
    /** @returns {import('../../domain/models/Category.js').Category[]} */
    getAll()        { throw new Error('CategoryRepository.getAll() not implemented'); }

    /** @param {string} id @returns {import('../../domain/models/Category.js').Category|null} */
    getById(id)     { throw new Error('CategoryRepository.getById() not implemented'); }

    /** @param {import('../../domain/models/Category.js').Category} category */
    save(category)  { throw new Error('CategoryRepository.save() not implemented'); }

    /** @param {string} id */
    delete(id)      { throw new Error('CategoryRepository.delete() not implemented'); }

    deleteAll()     { throw new Error('CategoryRepository.deleteAll() not implemented'); }
}