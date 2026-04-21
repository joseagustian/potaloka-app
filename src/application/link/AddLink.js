import { Link } from '../../domain/models/Link.js';

export class AddLink {
    constructor(linkRepository) {
        this.repo = linkRepository;
    }

    execute({ name, url, description = '', categoryId = null }) {
        const link = new Link({ name, url, description, categoryId });
        this.repo.save(link);
        return link;
    }
}