import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Messages', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/messages`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/An error message');
    await argosScreenshot(page, 'Messages');
  });
});
