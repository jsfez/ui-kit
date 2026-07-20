import { argosScreenshot } from '@argos-ci/puppeteer';

describe('SelectInput', () => {
  it('Default', async () => {
    await page.goto(`${globalThis.HOST}/select-input`);
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'SelectInput');
  });

  it('Open', async () => {
    await page.goto(`${globalThis.HOST}/select-input/open`);
    await page.click('#select-input');
    await page.waitForSelector('text/One');
    await argosScreenshot(page, 'SelectInput - open - without option groups');
  });
  it('Open with option groups', async () => {
    await page.goto(`${globalThis.HOST}/select-input/open-with-option-groups`);
    await page.click('#select-input');
    await argosScreenshot(
      page,
      'SelectInput - open - option group with no divider'
    );
  });
  it('Open with option groups and divider', async () => {
    await page.goto(
      `${globalThis.HOST}/select-input/open-with-option-groups-and-divider`
    );
    await page.click('#select-input');
    await argosScreenshot(
      page,
      'SelectInput - open - option group with divider'
    );
  });
});
