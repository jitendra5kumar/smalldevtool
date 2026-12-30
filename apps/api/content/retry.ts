/** Repeats a job that failed for a reason that may pass, with growing pauses. */
export async function withRetry<T>(label: string, job: () => Promise<T>, { attempts = 3, pauseMs = 2000 } = {}): Promise<T> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await job();
    } catch (error) {
      if (attempt >= attempts || (error as { permanent?: boolean }).permanent) throw error;
      console.warn(`${label}: attempt ${attempt} failed (${error instanceof Error ? error.message : "unknown error"}). Trying again.`);
      await new Promise((resolve) => setTimeout(resolve, pauseMs * 2 ** (attempt - 1)));
    }
  }
}

export async function request(url: string, init: RequestInit = {}, timeoutMs = 20_000) {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
  if (response.ok) return response;
  // Asking again does not help against a wrong key or address.
  const permanent = response.status >= 400 && response.status < 500 && response.status !== 429 && response.status !== 408;
  throw Object.assign(new Error(`${new URL(url).host} answered ${response.status}`), { permanent });
}
