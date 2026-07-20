import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Card', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/card`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/InsetScale');
    await argosScreenshot(page, 'Card');
  });
});
