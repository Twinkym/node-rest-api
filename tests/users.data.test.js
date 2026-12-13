import { test } from 'node:test';
import { strictEqual, deepStrictEqual } from 'node:assert/strict';
import { createUsersRepository } from '../src/data/users.data.js';

test('findAll should return an empty array when no users exists', () => {
    const repository = createUsersRepository();

    deepStrictEqual(repository.findAll(), []);
});

test('findAll should not expose the internal users array', () => {
    const repository = createUsersRepository();
    repository.create({ name: 'David', email: 'David@example.com'});

    const result = repository.findAll();
    result.push({ id: 999, name: 'External modification'});

    strictEqual(repository.findAll().length, 1);
});

test('findById should return undefined when does not exist', () => {
    const repository = createUsersRepository();

    strictEqual(repository.findById(999), undefined);
});

test('create should generate an incremental ID', () => {
    const repository = createUsersRepository();

    const first = repository.create({
        name: 'David',
        email: 'david@example.com'
    });

    const second = repository.create({
        name: 'Gladys',
        email: 'gladys@example.com'
    });

    strictEqual(first.id, 1);
    strictEqual(second.id, 2);
});

test('findById should return the requested user', () => {
    const repository = createUsersRepository();

    const expectedUser = {
        id: 1,
        name: 'David',
        email: 'david@example.com'
    };

    repository.create({
        name: expectedUser.name,
        email: expectedUser.email
    });

    deepStrictEqual(repository.findById(1), expectedUser);
});

test('findById should not expose the internal user object', () => {
    const repository = createUsersRepository();

    repository.create({
        name: 'David',
        email: 'david@example.com'
    });

    const user = repository.findById(1);
    user.name = 'Modified externally';

    strictEqual(repository.findById(1).name, 'David');
});

test('findByEmail should return the requested user when it exist', () => {
    const repository = createUsersRepository();

    const expectedUser = {
        id: 1,
        name: 'David',
        email: 'david@example.com'
    };

    repository.create({
        name: expectedUser.name,
        email: expectedUser.email
    });

    deepStrictEqual(repository.findByEmail('david@example.com'), expectedUser);
});

test('update should modify an existing user', () => {
    // Arrange
    const repository = createUsersRepository();

    const user = repository.create({
        name: 'David',
        email: 'david@example.com'
    });

    // Act
    const updatedUser = repository.update(user.id, {
        name: 'David Updated'
    });

    // Assert
    deepStrictEqual(updatedUser, {
        id: 1,
        name: 'David Updated',
        email: 'david@example.com'
    });
});
test('update should return undefined when user does not exist', () => {
    const repository = createUsersRepository();

    const result = repository.update(999, {
        name: 'David'
    });

    strictEqual(result, undefined);
});

test('update should preserve the original user ID', () => {
    const repository = createUsersRepository();

    const user = repository.create({
        name: 'David',
        email: 'david@example.com'
    });

    const updateUser = repository.update(user.id, {
        name: 'David Updated',
        id: 999
    });

    strictEqual(updateUser.id, 1);
    strictEqual(repository.findById(1).id, 1);
});

test('update should not expose the internal user object', () => {
    const repository = createUsersRepository();

    repository.create({
        name: 'David',
        email: 'david@example.com'
    });

    const updatedUser = repository.update(1, {
        name: 'David Updated'
    });

    updatedUser.name = 'External modification';

    strictEqual(
        repository.findById(1).name,
        'David Updated'
    );
});

test('each repository instance should have independent storage', () => {
    const firstRepository = createUsersRepository();
    const secondRepository = createUsersRepository();

    firstRepository.create({
        name: 'David',
        email: 'david@example.com'
    });

    deepStrictEqual(secondRepository.findAll(), []);
    strictEqual(secondRepository.create({
        name: 'Gladys',
        email: 'gladys@example.com'
    }).id, 1);
});
