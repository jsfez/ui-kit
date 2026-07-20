/**
 * NOTE:
 *  `no-sandbox` is passed as Puppeteer runs on Docker. This is a recommended CLI arg.
 *
 *  Ref: https://github.com/GoogleChrome/puppeteer/blob/master/docs/troubleshooting.md#setting-up-chrome-linux-sandbox
 */

module.exports = {
  launch: {
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH,
    headless: 'new',
    // Matches the width the Percy baseline was captured at (`.percy.yml`
    // snapshot.widths). Puppeteer would otherwise default to 800.
    defaultViewport: { width: 1024, height: 768 },
  },
  server: {
    command: 'pnpm visual-testing-app:preview',
    host: 'localhost',
    port: 3000,
    launchTimeout: 20000,
    protocol: 'http',
  },
};
