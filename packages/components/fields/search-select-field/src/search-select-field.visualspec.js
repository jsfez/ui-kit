import { argosScreenshot } from '@argos-ci/puppeteer';
import { getDocument, queries } from 'pptr-testing-library';

describe('SearchSelectField', () => {
  it('Default', async () => {
    await page.goto(`${globalThis.HOST}/search-select-field`);
    const doc = await getDocument(page);
    const selects = await queries.findAllByLabelText(doc, 'State');
    await expect(selects).toBeTruthy();
    await argosScreenshot(page, 'SearchSelectField');
  });

  it('Open', async () => {
    await page.goto(`${globalThis.HOST}/search-select-field`);
    const doc = await getDocument(page);
    const selects = await queries.findAllByLabelText(doc, 'State');
    const select = selects[0];
    await select.click();
    await argosScreenshot(page, 'SearchSelectField - open');
  });
});
