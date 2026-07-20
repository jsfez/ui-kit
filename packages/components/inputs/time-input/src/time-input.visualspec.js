import { argosScreenshot } from '@argos-ci/puppeteer';

describe('TimeInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/time-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'TimeInput');
  });
});
