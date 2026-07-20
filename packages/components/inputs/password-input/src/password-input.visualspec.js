import { argosScreenshot } from '@argos-ci/puppeteer';

describe('PasswordInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/password-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'PasswordInput');
  });
});
