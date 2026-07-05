const DECIMAL_PATTERN = /^[+-]?\d*\.?\d+$/;

export function parseDecimal(value: string | number): number {
  const normalized = typeof value === 'number' ? String(value) : value.trim();
  if (!DECIMAL_PATTERN.test(normalized)) {
    throw new Error(`Invalid decimal value: ${value}`);
  }
  return Number(normalized);
}

export function isWithinTolerance(
  actual: string | number,
  expected: number,
  tolerance: number,
): boolean {
  return Math.abs(parseDecimal(actual) - expected) <= tolerance;
}

export function calculateServiceFee(amountIn: number): number {
  return amountIn * 0.0001;
}
