import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Stamp', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/stamp`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/when critical');
    await argosScreenshot(page, 'Stamp');
  });
});
