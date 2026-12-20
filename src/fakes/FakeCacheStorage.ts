import { facade } from '@noeldemartin/utils';
import { vi } from 'vitest';

import FakeCache from './FakeCache';

export class FakeCacheStorageInstance {
    public caches = new Map<string, FakeCache>();

    public patchGlobal(): void {
        vi.stubGlobal('caches', this);
    }

    public async open(name: string): Promise<FakeCache> {
        const cache = this.caches.get(name) ?? new FakeCache();

        this.caches.set(name, cache);

        return cache;
    }

    public async keys(): Promise<string[]> {
        return Array.from(this.caches.keys());
    }

    public async delete(name: string): Promise<boolean> {
        return this.caches.delete(name);
    }
}

export default facade(FakeCacheStorageInstance);
