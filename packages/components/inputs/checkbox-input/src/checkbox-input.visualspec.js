import { argosScreenshot } from '@argos-ci/puppeteer';

describe('CheckboxInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/checkbox-input`);
  });

  it('CheckboxInput', async () => {
    await page.waitForSelector('text/when default');
    await argosScreenshot(page, 'Checkbox');
  });
});
