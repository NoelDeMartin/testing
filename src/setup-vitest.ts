import FakeCacheStorage from '@noeldemartin/testing/fakes/FakeCacheStorage';
import FakeLocalStorage from '@noeldemartin/testing/fakes/FakeLocalStorage';
import FakeServer from '@noeldemartin/testing/fakes/FakeServer';
import { forceEnv } from '@noeldemartin/utils';
import { beforeEach, vi } from 'vitest';

beforeEach(() => {
    forceEnv('testing');

    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.resetAllMocks();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();

    FakeCacheStorage.reset();
    FakeLocalStorage.reset();
    FakeServer.reset();
});
