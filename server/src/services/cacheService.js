const store = new Map();

const DEFAULT_TTL_MS = 60 * 1000;

function generateKey(username) {
  return `github:${username}`;
}

function get(key) {
  const entry = store.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return null;
  }
  return entry.data;
}

function set(key, data, ttlMs = DEFAULT_TTL_MS) {
  store.set(key, { data, expiresAt: Date.now() + ttlMs });
}

function clear() {
  store.clear();
}

module.exports = { generateKey, get, set, clear };
