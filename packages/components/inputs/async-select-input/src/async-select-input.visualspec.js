import { argosScreenshot } from '@argos-ci/puppeteer';
import { getDocument, queries } from 'pptr-testing-library';

describe('AsyncSelectInput', () => {
  it('Default', async () => {
    await page.goto(`${globalThis.HOST}/async-select-input`);
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'AsyncSelectInput');
  });

  it('Open', async () => {
    await page.goto(`${globalThis.HOST}/async-select-input-open`);
    const doc = await getDocument(page);
    const select = await queries.findByText(doc, 'One');
    await select.click();
    // typing triggers async loadOptions
    await select.type('Two');
    await argosScreenshot(page, 'AsyncSelectInput - open');
  });
});
