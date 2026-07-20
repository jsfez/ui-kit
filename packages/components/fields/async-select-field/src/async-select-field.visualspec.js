import { argosScreenshot } from '@argos-ci/puppeteer';
import { getDocument, queries } from 'pptr-testing-library';

describe('AsyncSelectField', () => {
  it('Default', async () => {
    await page.goto(`${globalThis.HOST}/async-select-field`);
    const doc = await getDocument(page);
    const selects = await queries.findAllByLabelText(doc, 'State');
    await expect(selects).toBeTruthy();
    await argosScreenshot(page, 'AsyncSelectField');
  });

  describe('with defaultOptions', () => {
    it('Open', async () => {
      await page.goto(`${globalThis.HOST}/async-select-field/interaction`);
      const doc = await getDocument(page);
      const selects = await queries.findAllByLabelText(doc, 'State');
      const select = selects[0];
      await select.click();
      await argosScreenshot(
        page,
        'AsyncSelectField - withDefaultOptions - open'
      );
    });
  });

  describe('without defaultOptions', () => {
    it('Open', async () => {
      await page.goto(
        `${globalThis.HOST}/async-select-field/interaction/without-default-options`
      );
      const doc = await getDocument(page);
      const selects = await queries.findAllByLabelText(doc, 'State');
      const select = selects[0];
      await select.click();
      await argosScreenshot(
        page,
        'AsyncSelectField - withDefaultOptions disabled - open'
      );
      // typing triggers async loadOptions
      await select.type('O');
      await argosScreenshot(
        page,
        'AsyncSelectField - withDefaultOptions disabled - open - after typing'
      );
    });
  });
});
