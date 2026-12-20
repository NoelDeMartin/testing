import FakeCacheStorage from '@noeldemartin/testing/fakes/FakeCacheStorage';
import FakeLocalStorage from '@noeldemartin/testing/fakes/FakeLocalStorage';
import FakeServer from '@noeldemartin/testing/fakes/FakeServer';
import { beforeEach, vi } from 'vitest';

beforeEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.clearAllMocks();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();

    FakeCacheStorage.reset();
    FakeLocalStorage.reset();
    FakeServer.reset();
});
