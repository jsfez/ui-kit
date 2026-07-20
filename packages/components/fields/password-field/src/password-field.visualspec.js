import { argosScreenshot } from '@argos-ci/puppeteer';

describe('PasswordField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/password-field`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Welcome Text');
    await argosScreenshot(page, 'PasswordField');
  });
});
