// src/domain/errors/DomainError.js

export class DomainError extends Error {
    constructor(message) {
        super(message);
        this.name = 'DomainError';
    }
}

export class ValidationError extends DomainError {
    constructor(field, message) {
        super(`[${field}] ${message}`);
        this.name = 'ValidationError';
        this.field = field;
    }
}