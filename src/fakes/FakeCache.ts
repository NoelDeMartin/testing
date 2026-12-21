const NULL_BODY_STATUSES = [204, 205, 304];

export interface FakeCachedResponse {
    body: Blob;
    status: number;
    statusText: string;
    headers: [string, string][];
}

export default class FakeCache {
    public responses = new Map<string, FakeCachedResponse>();

    public async match(url: string): Promise<Response | undefined> {
        const response = this.responses.get(url);

        return (
            response &&
            new Response(NULL_BODY_STATUSES.includes(response.status) ? null : response.body, {
                status: response.status,
                statusText: response.statusText,
                headers: response.headers,
            })
        );
    }

    public async put(url: string, response: Response): Promise<void> {
        this.responses.set(url, {
            body: await response.blob(),
            status: response.status,
            statusText: response.statusText,
            headers: Array.from(response.headers.entries()),
        });
    }

    public async keys(url?: string): Promise<string[]> {
        return Array.from(this.responses.keys()).filter((key) => !url || key === url);
    }

    public async delete(url: string): Promise<boolean> {
        return this.responses.delete(url);
    }
}
