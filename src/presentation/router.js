// src/presentation/router.js

export class Router {
    #routes  = {};
    #current = null;

    constructor(routes) {
        this.#routes = routes; // e.g. { '/': PublicView, '/admin': AdminView }
    }

    start() {
        window.addEventListener('hashchange', () => this.#resolve());
        this.#resolve(); // handle the initial URL on page load
    }

    navigate(path) {
        window.location.hash = path;
    }

    #resolve() {
        // window.location.hash is '#/admin' → strip '#' → '/admin'
        const hash = window.location.hash.slice(1) || '/';
        const handler = this.#routes[hash] ?? this.#routes['/'];

        if (this.#current?.teardown) this.#current.teardown();

        const app = document.getElementById('app');
        app.innerHTML = '';

        this.#current = handler;
        handler.render(app);
    }
}