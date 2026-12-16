export function isValidMsisdn(value: unknown): value is string {
  return typeof value === "string" && /^\d{10}$/.test(value);
}
