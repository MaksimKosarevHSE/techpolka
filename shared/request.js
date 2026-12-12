export async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      cache: 'no-store',
      headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Не удалось связаться с сервером. Попробуйте ещё раз.');
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const error = new Error(body?.error || 'Сервер не смог обработать запрос.');
    error.status = response.status;
    throw error;
  }
  return response.json();
}
