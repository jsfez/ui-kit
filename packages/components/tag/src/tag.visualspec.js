import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Tag', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/tag`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Normal');
    await argosScreenshot(page, 'Tag');
  });
});
