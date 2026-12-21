export default class FakeResponse implements Response {
    public static created(body: string = '', headers: Record<string, string> = {}): FakeResponse {
        return new FakeResponse(body, headers, 201);
    }

    public static success(body: string = '', headers: Record<string, string> = {}): FakeResponse {
        return new FakeResponse(body, headers);
    }

    public static notFound(body: string = '', headers: Record<string, string> = {}): FakeResponse {
        return new FakeResponse(body, headers, 404);
    }

    public static resetContent(body: string = '', headers: Record<string, string> = {}): FakeResponse {
        return new FakeResponse(body, headers, 205);
    }

    public static internalServerError(body: string = '', headers: Record<string, string> = {}): FakeResponse {
        return new FakeResponse(body, headers, 500);
    }

    public readonly body!: Response['body'];
    public readonly bodyUsed!: boolean;
    public readonly headers: Headers;
    public readonly redirected!: boolean;
    public readonly status: number;
    public readonly statusText: string = '';
    public readonly trailer!: Promise<Headers>;
    public readonly type!: Response['type'];
    public readonly url!: string;

    private rawBody: string;

    public get ok(): boolean {
        return this.status >= 200 && this.status < 300;
    }

    public constructor(rawBody: string = '', headers: Record<string, string> = {}, status: number = 200) {
        this.rawBody = rawBody;
        this.headers = new Headers(headers);
        this.status = status;
    }

    public async arrayBuffer(): Promise<ArrayBuffer> {
        throw new Error('FakeResponse.arrayBuffer() is not implemented');
    }

    public async blob(): Promise<Blob> {
        return new Blob([this.rawBody], { type: this.headers.get('Content-Type') ?? '' });
    }

    public bytes(): Response extends { bytes(): infer TResponse } ? TResponse : Promise<Uint8Array> {
        throw new Error('FakeResponse.bytes() is not implemented');
    }

    public async formData(): Promise<FormData> {
        throw new Error('FakeResponse.formData() is not implemented');
    }

    public async json(): Promise<unknown> {
        return JSON.parse(this.rawBody);
    }

    public async text(): Promise<string> {
        return this.rawBody;
    }

    public textStream(): ReadableStream<string> {
        throw new Error('FakeResponse.textStream() is not implemented');
    }

    public clone(): Response {
        return new FakeResponse(this.rawBody, Object.fromEntries(this.headers.entries()), this.status);
    }
}
