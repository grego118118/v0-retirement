// Jest stub for @vercel/analytics (the real package is ESM-only).
const track = jest.fn()

module.exports = {
  track,
  Analytics: () => null,
}
