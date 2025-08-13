// Simple utility with edge cases for test generation
export function clamp(value, min = 0, max = 100) {
  if (min > max) throw new Error("min cannot be greater than max");
  return Math.min(Math.max(value, min), max);
}

export function mean(numbers) {
  if (!Array.isArray(numbers)) throw new TypeError("numbers must be an array");
  if (numbers.length === 0) return NaN;
  const sum = numbers.reduce((acc, n) => acc + Number(n), 0);
  return sum / numbers.length;
}
