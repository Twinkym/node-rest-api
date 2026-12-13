export function createUsersRepository() {
    const users = [];
    let nextId = 1;

    function findAll() {
        return structuredClone(users);
    }

    function findById(id) {
        const user = users.find(user => user.id === id);
        return user ? structuredClone(user) : undefined;
    }

    function findByEmail(email) {
        const user = users.find(user => user.email === email);
        return user ? structuredClone(user) : undefined;
    }

    function create(userData) {
        const user = {
            ...userData,
            id: nextId++
        };

        users.push(user);

        return structuredClone(user);
    }

    function update(id, userData) {
        const user = users.find(user => user.id === id);

        if (!user) return undefined;

        Object.assign(user, userData, { id });

        return structuredClone(user);
    }

    return {
        findAll,
        findById,
        findByEmail,
        create,
        update
    };

}
