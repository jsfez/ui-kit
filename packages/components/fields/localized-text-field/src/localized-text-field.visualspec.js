import { argosScreenshot } from '@argos-ci/puppeteer';

describe('LocalizedTextField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/localized-text-field`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Welcome Text');
    await argosScreenshot(page, 'LocalizedTextField');
  });
});
