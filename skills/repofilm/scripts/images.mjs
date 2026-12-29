import { githubImage } from "../assets/repo.mjs";

const MiB = 1024 * 1024;

// Reserve one shared budget for all pictures, including responses without Content-Length.
export function pictures(decode, { max = 4 * MiB, total = 12 * MiB, timeout = 8000 } = {}) {
  let signal;
  let queue = Promise.resolve();
  return async (url) => {
    if (!githubImage(url) || total <= 0) return null;
    signal ??= AbortSignal.timeout(timeout);
    try {
      const response = await fetch(url, { signal, redirect: "error", credentials: "omit" });
      const type = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
      if (!response.ok || !/^image\/(png|jpeg|gif|webp|avif)$/.test(type) ||
          Number(response.headers.get("content-length")) > Math.min(total, max)) {
        await response.body?.cancel();
        return null;
      }
      const chunks = [];
      let size = 0;
      for await (const chunk of response.body) {
        size += chunk.length;
        total -= chunk.length;
        if (total < 0 || size > max || signal.aborted) return null;
        chunks.push(chunk);
      }
      if (!size) return null;
      const data = "data:" + type + ";base64," + Buffer.concat(chunks).toString("base64");
      // The private Chrome pipe accepts one command at a time.
      const current = queue.then(() => signal.aborted ? null : decode(data, signal));
      queue = current.catch(() => null);
      return await queue;
    } catch {
      return null;
    }
  };
}
