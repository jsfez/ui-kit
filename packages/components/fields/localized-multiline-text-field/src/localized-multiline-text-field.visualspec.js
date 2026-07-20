import { argosScreenshot } from '@argos-ci/puppeteer';

describe('LocalizedMultilineTextField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/localized-multiline-text-field`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Welcome Text');
    await argosScreenshot(page, 'LocalizedMultilineTextField');
  });
});
