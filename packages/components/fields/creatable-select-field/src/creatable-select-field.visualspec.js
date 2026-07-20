import { argosScreenshot } from '@argos-ci/puppeteer';

describe('CreatableSelectField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/creatable-select-field`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/State');
    await argosScreenshot(page, 'CreatableSelectField');
  });
});
