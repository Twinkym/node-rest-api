import { test } from 'node:test';
import { strictEqual, deepStrictEqual } from 'node:assert/strict';
import app from '../src/config/app.js';

test('GET /api/health should return HTTP 200', async () => {
    const server = app.listen(0);

    await new Promise((resolve) => {
        server.once('listening', resolve);
    });

    try {
        const { port } = server.address();
        const response = await fetch(
            `http://127.0.0.1:${port}/api/health`
        );

        strictEqual(response.status, 200);
        deepStrictEqual(await response.json(), { status: 'ok' });
    } finally {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) reject(error);
                else resolve();
            });
        });
    };
});