import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Avatar', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/avatar`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/when gravatar hash is known');
    await argosScreenshot(page, 'Avatar');
  });
});
