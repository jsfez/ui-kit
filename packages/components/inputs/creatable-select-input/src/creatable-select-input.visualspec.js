import { argosScreenshot } from '@argos-ci/puppeteer';

describe('CreatableSelectInput', () => {
  it('CreatableSelectInput', async () => {
    await page.goto(`${globalThis.HOST}/creatable-select-input`);
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'CreatableSelectInput');
  });

  it('Open', async () => {
    await page.goto(`${globalThis.HOST}/creatable-select-input-open`);
    await page.click('#creatable-select-input');
    await page.waitForSelector('text/One');
    await argosScreenshot(page, 'CreatableSelectInput - open');
  });
});
