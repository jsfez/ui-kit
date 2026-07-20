import { argosScreenshot } from '@argos-ci/puppeteer';

describe('CollapsiblePanel', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/collapsible-panel`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/condensed');
    await argosScreenshot(page, 'CollapsiblePanel');
  });
});
