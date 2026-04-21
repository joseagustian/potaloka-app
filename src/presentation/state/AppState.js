// src/presentation/state/AppState.js

export class AppState {
    #state     = {};
    #listeners = {};

    set(key, value) {
        this.#state[key] = value;
        (this.#listeners[key] ?? []).forEach(fn => fn(value));
    }

    get(key) {
        return this.#state[key];
    }

    // Subscribe to a key — callback fires whenever that key changes
    subscribe(key, fn) {
        this.#listeners[key] ??= [];
        this.#listeners[key].push(fn);

        // Return unsubscribe function
        return () => {
        this.#listeners[key] = this.#listeners[key].filter(f => f !== fn);
        };
    }

    // Initialize multiple keys at once — useful in main.js bootstrap
    init(initialState = {}) {
        Object.entries(initialState).forEach(([key, value]) => {
        this.#state[key] = value;
        });
    }
}

// Singleton — the whole app shares one state instance
export const appState = new AppState();