import sharp from "sharp";

// One thread per image: requests already run side by side, so more threads only fight for CPU.
sharp.concurrency(1);

const MAX_RUNNING = Math.max(1, Number(process.env.HEAVY_JOB_CONCURRENCY) || 2);
const MAX_WAITING = 10;

let running = 0;
const waiting: Array<() => void> = [];

/**
 * Limits how many CPU-heavy jobs (LibreOffice, Ghostscript, background removal) run at once.
 * Without it, a few visitors at the same moment can occupy every core and stall the whole API.
 */
export async function runHeavyJob<T>(job: () => Promise<T>): Promise<T> {
  if (running >= MAX_RUNNING) {
    if (waiting.length >= MAX_WAITING) {
      throw Object.assign(new Error("The server is busy right now. Please try again in a minute."), { status: 503 });
    }
    // The finishing job hands its slot over, so `running` stays the same.
    await new Promise<void>((resolve) => waiting.push(resolve));
  } else {
    running += 1;
  }

  try {
    return await job();
  } finally {
    const next = waiting.shift();
    if (next) next();
    else running -= 1;
  }
}
