// src/data/repositories/LinkRepository.js

export class LinkRepository {
    /** @returns {import('../../domain/models/Link.js').Link[]} */
    getAll()        { throw new Error('LinkRepository.getAll() not implemented'); }

    /** @param {string} id @returns {import('../../domain/models/Link.js').Link|null} */
    getById(id)     { throw new Error('LinkRepository.getById() not implemented'); }

    /** @param {import('../../domain/models/Link.js').Link} link */
    save(link)      { throw new Error('LinkRepository.save() not implemented'); }

    /** @param {string} id */
    delete(id)      { throw new Error('LinkRepository.delete() not implemented'); }

    deleteAll()     { throw new Error('LinkRepository.deleteAll() not implemented'); }
}