declare const process:
  | {
      env?: Record<string, string | undefined>;
    }
  | undefined;

export type ApiClientOptions = {
  baseUrl?: string;
  token?: string;
  headers?: HeadersInit;
};

export class ApiError<T = unknown> extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body: T,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function atomyQFetcher<T>(
  url: string,
  options: RequestInit = {},
  clientOptions: ApiClientOptions = {},
): Promise<T> {
  const envBaseUrl =
    typeof process !== "undefined"
      ? process.env?.NEXT_PUBLIC_API_URL
      : undefined;
  const baseUrl =
    clientOptions.baseUrl ?? envBaseUrl ?? "http://localhost:8000/api";
  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (options.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (clientOptions.token) {
    headers.set("Authorization", `Bearer ${clientOptions.token}`);
  }

  new Headers(clientOptions.headers).forEach((value, key) =>
    headers.set(key, value),
  );

  const response = await fetch(`${baseUrl}${url}`, {
    ...options,
    headers,
  });

  const text = await response.text();
  const body = text ? JSON.parse(text) : undefined;

  if (!response.ok) {
    throw new ApiError(
      response.statusText || "API request failed",
      response.status,
      body,
    );
  }

  return body as T;
}
