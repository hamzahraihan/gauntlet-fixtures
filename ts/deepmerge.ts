type AnyRecord = Record<string, unknown>;

function isPlainObject(value: unknown): value is AnyRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// deepMerge merges source into a copy of target. Nested plain objects are
// merged recursively; every other value from source wins.
export function deepMerge<T extends AnyRecord>(target: T, source: AnyRecord): T {
  const out: AnyRecord = { ...target };
  for (const [key, value] of Object.entries(source)) {
    const existing = out[key];
    if (isPlainObject(existing) && isPlainObject(value)) {
      out[key] = { ...existing, ...value };
    } else {
      out[key] = value;
    }
  }
  return out as T;
}
