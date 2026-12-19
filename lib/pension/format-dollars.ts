/** Whole-dollar display used in Option C descriptions and the paid PDF. */
export function formatWholeDollars(amount: number): string {
  const value = Number.isFinite(amount) ? Math.round(amount) : 0
  return `$${value.toLocaleString("en-US")}`
}

/**
 * Add thousands separators to bare `$47514` amounts inside report copy.
 * Already-formatted values such as `$47,514` are left unchanged.
 */
export function formatBareCurrencyInText(text: string): string {
  return String(text ?? "").replace(/\$(\d{4,})(?!,)/g, (_, digits: string) =>
    formatWholeDollars(Number(digits)),
  )
}
