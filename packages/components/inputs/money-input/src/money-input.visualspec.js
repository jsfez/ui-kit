import { argosScreenshot } from '@argos-ci/puppeteer';

describe('MoneyInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/money-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'MoneyInput');
  });
});
