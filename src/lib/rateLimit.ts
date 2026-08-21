// Client-side rate limiter & cooldown helper untuk SPMB auth.
// Catatan: ini bukan proteksi server-side; hanya menahan abuse normal dari UI.

const now = () => Date.now();

export type RateResult = { ok: boolean; retryInSec: number; reason?: "cooldown" | "lockout" };

interface AttemptRecord {
  attempts: number[]; // timestamps
  lockedUntil?: number;
}

const readRecord = (key: string): AttemptRecord => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : { attempts: [] };
  } catch {
    return { attempts: [] };
  }
};

const writeRecord = (key: string, rec: AttemptRecord) => {
  try { localStorage.setItem(key, JSON.stringify(rec)); } catch { /* ignore */ }
};

/** Cooldown sederhana berbasis timestamp terakhir (persist di localStorage). */
export const setCooldown = (key: string, seconds: number) => {
  try { localStorage.setItem(`cd:${key}`, String(now() + seconds * 1000)); } catch { /* ignore */ }
};

export const getCooldownRemaining = (key: string): number => {
  try {
    const v = Number(localStorage.getItem(`cd:${key}`) || 0);
    return Math.max(0, Math.ceil((v - now()) / 1000));
  } catch { return 0; }
};

/**
 * Cek apakah aksi diizinkan. Maks `maxAttempts` dalam `windowSec`.
 * Jika terlampaui, kunci `lockoutSec`.
 */
export const checkRateLimit = (
  key: string,
  opts: { maxAttempts: number; windowSec: number; lockoutSec: number },
): RateResult => {
  const rec = readRecord(`rl:${key}`);
  const t = now();
  if (rec.lockedUntil && rec.lockedUntil > t) {
    return { ok: false, reason: "lockout", retryInSec: Math.ceil((rec.lockedUntil - t) / 1000) };
  }
  const windowStart = t - opts.windowSec * 1000;
  rec.attempts = rec.attempts.filter((ts) => ts > windowStart);
  if (rec.attempts.length >= opts.maxAttempts) {
    rec.lockedUntil = t + opts.lockoutSec * 1000;
    writeRecord(`rl:${key}`, rec);
    return { ok: false, reason: "lockout", retryInSec: opts.lockoutSec };
  }
  return { ok: true, retryInSec: 0 };
};

/** Catat satu percobaan (panggil setelah aksi terjadi atau gagal). */
export const recordAttempt = (key: string) => {
  const rec = readRecord(`rl:${key}`);
  rec.attempts.push(now());
  writeRecord(`rl:${key}`, rec);
};

/** Reset percobaan setelah sukses. */
export const resetAttempts = (key: string) => {
  try { localStorage.removeItem(`rl:${key}`); } catch { /* ignore */ }
};
