import { describe, expect, it } from 'vite-plus/test';

import FakeCache from './FakeCache';
import FakeResponse from './FakeResponse';

describe('FakeCache', () => {
    it('Keeps status, status text and headers', async () => {
        // Arrange
        const cache = new FakeCache();
        const url = 'https://alice.example/avatar.png';

        // Act
        await cache.put(
            url,
            new Response('avatar', { status: 203, statusText: 'Cached', headers: { 'X-Cached-At': '42' } }),
        );

        // Assert
        const response = await cache.match(url);

        expect(response?.status).toEqual(203);
        expect(response?.statusText).toEqual('Cached');
        expect(response?.headers.get('X-Cached-At')).toEqual('42');
        expect(await response?.text()).toEqual('avatar');
    });

    it('Matches responses without body', async () => {
        // Arrange
        const cache = new FakeCache();

        // Act
        await cache.put('https://alice.example/empty', new Response(null, { status: 204 }));
        await cache.put('https://alice.example/reset', FakeResponse.resetContent());

        // Assert
        expect((await cache.match('https://alice.example/empty'))?.status).toEqual(204);
        expect((await cache.match('https://alice.example/reset'))?.status).toEqual(205);
    });

    it('Returns undefined for missing responses', async () => {
        // Arrange
        const cache = new FakeCache();

        // Act
        const response = await cache.match('https://alice.example/missing');

        // Assert
        expect(response).toBeUndefined();
    });
});
