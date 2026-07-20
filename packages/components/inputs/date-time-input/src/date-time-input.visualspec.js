import { argosScreenshot } from '@argos-ci/puppeteer';

describe('DateTimeInput', () => {
  it('Default', async () => {
    await page.goto(`${globalThis.HOST}/date-time-input`);
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'DateTimeInput');
  });
  it('Open', async () => {
    await page.goto(`${globalThis.HOST}/date-time-input-open`);
    await page.click('#date-time-input');
    await page.waitForSelector('text/November');
    await argosScreenshot(page, 'DateTimeInput - open');
  });
});
