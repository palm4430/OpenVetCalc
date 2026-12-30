function rer(kg) {
  if (!Number.isFinite(kg) || kg <= 0) return null
  return 70 * kg ** 0.75
}
if (typeof module !== 'undefined') module.exports = rer
