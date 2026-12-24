import { test, expect, _electron as electron } from '@playwright/test';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

// Starts the packaged app (built with `SMOKE_TEST=1 npm run package`) and checks
// that the main screen renders without renderer errors.
const packagedBinary = path.join(
  __dirname, '..', '..', 'out', 'westerham-finance-app-linux-x64', 'westerham-finance-app',
);

test('packaged app starts and renders the main screen', async () => {
  expect(fs.existsSync(packagedBinary), `missing ${packagedBinary}; run SMOKE_TEST=1 npm run package`).toBe(true);

  // Throwaway user-data dir: the app creates an empty database here, never a real one.
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'finance-smoke-'));
  const errors: string[] = [];
  const app = await electron.launch({
    executablePath: packagedBinary,
    args: ['--no-sandbox', `--user-data-dir=${userDataDir}`],
  });
  try {
    app.on('window', (win) => {
      win.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
      win.on('console', (m) => {
        if (m.type() === 'error') errors.push(`console.error: ${m.text()}`);
      });
    });
    const page = await app.firstWindow();
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`console.error: ${m.text()}`);
    });
    const mainScreen = page.getByRole('button', { name: /Pivot Table/ });
    let mainScreenError: unknown;
    try {
      await expect(mainScreen).toBeVisible({ timeout: 30000 });
    } catch (e) {
      mainScreenError = e;
    }
    // Report renderer errors first: they explain a blank window (e.g. React error #527).
    expect(errors, `renderer errors:\n${errors.join('\n')}`).toEqual([]);
    if (mainScreenError) throw mainScreenError;
  } finally {
    await app.close();
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
});
