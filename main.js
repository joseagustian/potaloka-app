// main.js

import { LocalStorageLinkRepo }       from './src/data/storage/LocalStorageAdapter.js';
import { LocalStorageCategoryRepo }   from './src/data/storage/LocalStorageAdapter.js';
import { LocalStorageCollectionRepo } from './src/data/storage/LocalStorageAdapter.js';

import { AddLink }          from './src/application/link/AddLink.js';
import { EditLink }         from './src/application/link/EditLink.js';
import { DeleteLink }       from './src/application/link/DeleteLink.js';
import { GetLinks }         from './src/application/link/GetLinks.js';
import { AddCategory }      from './src/application/category/AddCategory.js';
import { EditCategory }     from './src/application/category/EditCategory.js';
import { DeleteCategory }   from './src/application/category/DeleteCategory.js';
import { GetCategories }    from './src/application/category/GetCategories.js';
import { GetCollection }    from './src/application/collection/GetCollection.js';
import { UpdateCollection } from './src/application/collection/UpdateCollection.js';

import { PublicView } from './src/presentation/pages/PublicView.js';

import { appState }   from './src/presentation/state/AppState.js';
import { Router }     from './src/presentation/router.js';
import { AdminView }  from './src/presentation/pages/AdminView.js';


// ── Repositories ─────────────────────────────────────────────────────────────
const linkRepo       = new LocalStorageLinkRepo();
const categoryRepo   = new LocalStorageCategoryRepo();
const collectionRepo = new LocalStorageCollectionRepo();

// ── Use cases ────────────────────────────────────────────────────────────────
const useCases = {
    addLink:          new AddLink(linkRepo),
    editLink:         new EditLink(linkRepo),
    deleteLink:       new DeleteLink(linkRepo),
    getLinks:         new GetLinks(linkRepo),
    addCategory:      new AddCategory(categoryRepo),
    editCategory:     new EditCategory(categoryRepo),
    deleteCategory:   new DeleteCategory(categoryRepo, linkRepo),
    getCategories:    new GetCategories(categoryRepo),
    getCollection:    new GetCollection(collectionRepo),
    updateCollection: new UpdateCollection(collectionRepo),
};

// ── Pages ────────────────────────────────────────────────────────────────────
const publicView = new PublicView(useCases);
const adminView  = new AdminView({ ...useCases, appState });

// ── Router ───────────────────────────────────────────────────────────────────
const router = new Router({
    '/':      publicView,
    '/admin': adminView,
});

router.start();
router.start();