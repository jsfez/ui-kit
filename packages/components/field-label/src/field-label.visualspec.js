import { argosScreenshot } from '@argos-ci/puppeteer';

describe('FieldLabel', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/field-label`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Hello');
    await argosScreenshot(page, 'FieldLabel');
  });
});
