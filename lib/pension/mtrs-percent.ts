// A Tier 2 age factor may use three decimal places in percentage points.
// One tenth of a service year can add a fourth. Never use these labels to price benefits.
export function teacherPercentPoints(rate: number): number {
  return Number((rate * 100).toFixed(4))
}

export function teacherPercentLabel(rate: number, minDigits = 1): string {
  return teacherPercentPoints(rate).toLocaleString("en-US", {
    minimumFractionDigits: minDigits,
    maximumFractionDigits: 4,
    useGrouping: false,
  }) + "%"
}
