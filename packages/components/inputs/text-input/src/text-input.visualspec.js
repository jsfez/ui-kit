import { argosScreenshot } from '@argos-ci/puppeteer';

describe('TextInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/text-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/hello world how are you');
    await argosScreenshot(page, 'TextInput');
  });
});
