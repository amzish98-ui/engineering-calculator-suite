export function formatNumber(value, sigFigs = 6) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—'
  if (value === 0) return '0'
  const abs = Math.abs(value)
  if (abs >= 1e6 || abs < 1e-4) return value.toExponential(4)
  return Number(value.toPrecision(sigFigs)).toString()
}
