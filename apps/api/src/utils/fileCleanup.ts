import fs from "fs";
import os from "os";
import path from "path";

export function ensureTempDir(dir?: string) {
  const defaultDir =
    process.env.NODE_ENV === "production"
      ? path.join(os.tmpdir(), "smalldevtool-temp")
      : path.join(process.cwd(), "temp");
  const tempDir = dir || defaultDir;
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
  }
  return tempDir;
}

export async function cleanupFiles(paths: string[] | string) {
  const arr = Array.isArray(paths) ? paths : [paths];
  await Promise.all(
    arr.map(async (p) => {
      if (!p) return;
      try {
        // prefer fs.rm when available
        // @ts-ignore
        if (fs.promises && typeof fs.promises.rm === "function") {
          await fs.promises.rm(p, { force: true });
        } else {
          await fs.promises.unlink(p).catch(() => {});
        }
      } catch {
        // ignore errors
      }
    })
  );
}

export async function cleanupOldTempFiles(tempDirArg?: string, olderThanMs = 60 * 60 * 1000) {
  const tempDir = ensureTempDir(tempDirArg);
  let names: string[] = [];
  try {
    names = await fs.promises.readdir(tempDir);
  } catch {
    return;
  }

  const now = Date.now();
  await Promise.all(
    names.map(async (name) => {
      try {
        const full = path.join(tempDir, name);
        const st = await fs.promises.stat(full);
        if (now - st.mtimeMs > olderThanMs) {
          await fs.promises.rm(full, { recursive: true, force: true }).catch(() => {});
        }
      } catch {
        // ignore
      }
    })
  );
}

export function scheduleTempCleanup(intervalMs = 15 * 60 * 1000, olderThanMs = 60 * 60 * 1000) {
  const id = setInterval(() => {
    cleanupOldTempFiles(undefined, olderThanMs).catch((err) => console.error("Temp cleanup error", err));
  }, intervalMs);

  process.on("exit", () => clearInterval(id));
  return id;
}
