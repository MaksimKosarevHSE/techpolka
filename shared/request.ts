export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

export async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      cache: 'no-store',
      headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') throw error;
    throw new Error('Не удалось связаться с сервером. Попробуйте ещё раз.');
  }

  if (!response.ok) {
    const body: { error?: string } | null = await response.json().catch(() => null);
    throw new ApiError(body?.error || 'Сервер не смог обработать запрос.', response.status);
  }
  return response.json();
}
