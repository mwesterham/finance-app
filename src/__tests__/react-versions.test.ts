// react and react-dom must be the exact same version, or the renderer throws
// React error #527 at startup and shows a blank window (v1.0.21, 2026-12-23).
describe('react versions', () => {
  it('react and react-dom are the same version', () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const react = require('react/package.json').version;
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const reactDom = require('react-dom/package.json').version;
    expect(reactDom).toBe(react);
  });
});
