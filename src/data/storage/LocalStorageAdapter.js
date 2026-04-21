// src/data/storage/LocalStorageAdapter.js

import { LinkRepository }       from '../repositories/LinkRepository.js';
import { CategoryRepository }   from '../repositories/CategoryRepository.js';
import { CollectionRepository } from '../repositories/CollectionRepository.js';
import { Link }                 from '../../domain/models/Link.js';
import { Category }             from '../../domain/models/Category.js';
import { Collection }           from '../../domain/models/Collection.js';

// ─── Helpers ────────────────────────────────────────────────────────────────

function read(key) {
    try {
        return JSON.parse(localStorage.getItem(key) ?? 'null');
    } catch {
        return null;
    }
}

function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// ─── Link ────────────────────────────────────────────────────────────────────

const LINKS_KEY = 'potaloka:links';

export class LocalStorageLinkRepo extends LinkRepository {
    getAll() {
        const raw = read(LINKS_KEY) ?? [];
        return raw.map(Link.fromJSON);
    }

    getById(id) {
        return this.getAll().find(l => l.id === id) ?? null;
    }

    save(link) {
        const all = this.getAll().filter(l => l.id !== link.id);
        write(LINKS_KEY, [...all, link].map(l => l.toJSON()));
    }

    delete(id) {
        const filtered = this.getAll().filter(l => l.id !== id);
        write(LINKS_KEY, filtered.map(l => l.toJSON()));
    }

    deleteAll() {
        write(LINKS_KEY, []);
    }
}

// ─── Category ────────────────────────────────────────────────────────────────

const CATEGORIES_KEY = 'potaloka:categories';

export class LocalStorageCategoryRepo extends CategoryRepository {
    getAll() {
        const raw = read(CATEGORIES_KEY) ?? [];
        return raw.map(Category.fromJSON);
    }

    getById(id) {
        return this.getAll().find(c => c.id === id) ?? null;
    }

    save(category) {
        const all = this.getAll().filter(c => c.id !== category.id);
        write(CATEGORIES_KEY, [...all, category].map(c => c.toJSON()));
    }

    delete(id) {
        const filtered = this.getAll().filter(c => c.id !== id);
        write(CATEGORIES_KEY, filtered.map(c => c.toJSON()));
    }

    deleteAll() {
        write(CATEGORIES_KEY, []);
    }
}

// ─── Collection ──────────────────────────────────────────────────────────────

const COLLECTION_KEY = 'potaloka:collection';

export class LocalStorageCollectionRepo extends CollectionRepository {
    get() {
        const raw = read(COLLECTION_KEY);
        return raw ? Collection.fromJSON(raw) : null;
    }

    save(collection) {
        write(COLLECTION_KEY, collection.toJSON());
    }
}