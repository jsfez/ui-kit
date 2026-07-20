import { argosScreenshot } from '@argos-ci/puppeteer';

describe('RadioField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/radio-field`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Welcome Text');
    await argosScreenshot(page, 'RadioField');
  });
});
