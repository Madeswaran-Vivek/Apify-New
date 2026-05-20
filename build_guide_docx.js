// Build the "How to launch on Apify" guide as a .docx file.
const fs = require('fs');
const {
    Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
    PageOrientation, LevelFormat, BorderStyle, ExternalHyperlink,
    Table, TableRow, TableCell, WidthType, ShadingType,
} = require('docx');

// ---------- helpers ----------
const FONT = 'Arial';

const P = (text, opts = {}) =>
    new Paragraph({
        spacing: { after: 120 },
        ...opts,
        children: Array.isArray(text)
            ? text
            : [new TextRun({ text, font: FONT, size: 22 })],
    });

const H = (text, level) =>
    new Paragraph({
        heading: level,
        spacing: { before: 280, after: 160 },
        children: [new TextRun({ text, font: FONT, bold: true })],
    });

const bullet = (text) =>
    new Paragraph({
        numbering: { reference: 'bullets', level: 0 },
        spacing: { after: 80 },
        children: typeof text === 'string'
            ? [new TextRun({ text, font: FONT, size: 22 })]
            : text,
    });

const numbered = (text) =>
    new Paragraph({
        numbering: { reference: 'numbers', level: 0 },
        spacing: { after: 80 },
        children: typeof text === 'string'
            ? [new TextRun({ text, font: FONT, size: 22 })]
            : text,
    });

const code = (text) =>
    new Paragraph({
        spacing: { before: 80, after: 120 },
        shading: { type: ShadingType.CLEAR, fill: 'F2F2F2' },
        indent: { left: 200 },
        children: [new TextRun({
            text,
            font: 'Consolas',
            size: 20,
        })],
    });

const link = (text, url) =>
    new ExternalHyperlink({
        link: url,
        children: [new TextRun({
            text,
            font: FONT,
            size: 22,
            color: '0563C1',
            underline: {},
        })],
    });

const bold = (text) => new TextRun({ text, font: FONT, size: 22, bold: true });
const run  = (text) => new TextRun({ text, font: FONT, size: 22 });

// ---------- a small table for the "what it costs" section ----------
const border = { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' };
const borders = { top: border, bottom: border, left: border, right: border };
const cell = (text, opts = {}) => new TableCell({
    borders,
    width: { size: opts.w, type: WidthType.DXA },
    shading: opts.head ? { type: ShadingType.CLEAR, fill: 'D9E2F3' } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({
        children: [new TextRun({
            text, font: FONT, size: 22, bold: !!opts.head,
        })],
    })],
});

const costTable = new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [4680, 4680],
    rows: [
        new TableRow({ children: [
            cell('Run size', { w: 4680, head: true }),
            cell('Rough cost (USD)', { w: 4680, head: true }),
        ]}),
        new TableRow({ children: [
            cell('Small test (10 products)', { w: 4680 }),
            cell('$0.05 – $0.15', { w: 4680 }),
        ]}),
        new TableRow({ children: [
            cell('Medium (100 products)', { w: 4680 }),
            cell('$0.50 – $1.50', { w: 4680 }),
        ]}),
        new TableRow({ children: [
            cell('Large (1,000 products)', { w: 4680 }),
            cell('$5 – $15', { w: 4680 }),
        ]}),
    ],
});

// ---------- the document ----------
const doc = new Document({
    creator: 'RSA Tech',
    title: 'How to launch the B2B SaaS US Scraper on Apify',
    styles: {
        default: { document: { run: { font: FONT, size: 22 } } },
        paragraphStyles: [
            { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
              run: { size: 36, bold: true, font: FONT, color: '1F3864' },
              paragraph: { spacing: { before: 320, after: 200 }, outlineLevel: 0 } },
            { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
              run: { size: 28, bold: true, font: FONT, color: '2E74B5' },
              paragraph: { spacing: { before: 280, after: 140 }, outlineLevel: 1 } },
            { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
              run: { size: 24, bold: true, font: FONT, color: '2E74B5' },
              paragraph: { spacing: { before: 220, after: 100 }, outlineLevel: 2 } },
        ],
    },
    numbering: {
        config: [
            { reference: 'bullets',
              levels: [{ level: 0, format: LevelFormat.BULLET, text: '•',
                alignment: AlignmentType.LEFT,
                style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
            { reference: 'numbers',
              levels: [
                { level: 0, format: LevelFormat.DECIMAL, text: '%1.',
                  alignment: AlignmentType.LEFT,
                  style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
              ] },
        ],
    },
    sections: [{
        properties: {
            page: {
                size: { width: 12240, height: 15840 }, // US Letter
                margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
            },
        },
        children: [
            // Title
            new Paragraph({
                alignment: AlignmentType.LEFT,
                spacing: { after: 120 },
                children: [new TextRun({
                    text: 'How to launch the B2B SaaS US Scraper on Apify',
                    font: FONT, size: 44, bold: true, color: '1F3864',
                })],
            }),
            new Paragraph({
                spacing: { after: 320 },
                children: [new TextRun({
                    text: 'A simple, step-by-step guide. No coding experience required after this point — you already have the code.',
                    font: FONT, size: 22, italics: true, color: '595959',
                })],
            }),

            // ----- Before you start -----
            H('Before you start', HeadingLevel.HEADING_1),
            P('You need three things:'),
            numbered([bold('The folder I built — '), run('b2b-saas-us-scraper (or the .zip of it).')]),
            numbered([bold('A free Apify account — '), run('sign up at '), link('apify.com', 'https://apify.com'), run('. The free plan gives you $5 of usage credit each month, which is enough to test the Actor.')]),
            numbered('About 15 minutes the first time.'),
            P('There are two ways to get your code onto Apify. Pick whichever feels easier:'),
            bullet([bold('Option A — Web upload '), run('(no terminal, easiest for first-timers).')]),
            bullet([bold('Option B — Command line '), run('(faster once you’ve done it once).')]),

            // ----- Option A -----
            H('Option A — Upload through the website', HeadingLevel.HEADING_1),

            H('Step 1: Create a new Actor', HeadingLevel.HEADING_2),
            numbered([run('Log in to '), link('console.apify.com', 'https://console.apify.com'), run('.')]),
            numbered([run('In the left menu click '), bold('Actors'), run(' → '), bold('Development'), run('.')]),
            numbered([run('Click the '), bold('Create new'), run(' button (top right).')]),
            numbered([run('Choose the template called '), bold('“Empty”'), run(' (or “Start from scratch”). Don’t pick one of the pre-built templates — you already have your own code.')]),
            numbered([run('Give it a name like '), bold('b2b-saas-us-scraper'), run(' and click '), bold('Create'), run('.')]),

            H('Step 2: Replace the starter code with yours', HeadingLevel.HEADING_2),
            P('Apify opens a web-based code editor. You’ll see a few placeholder files. You need to replace them with the files from the folder I built.'),
            numbered('In the file tree on the left, delete the placeholder files (right-click → Delete).'),
            numbered([run('Click the '), bold('Upload files'), run(' button (it looks like an upload arrow at the top of the file tree).')]),
            numbered([run('Drag and drop '), bold('all the files and folders'), run(' from b2b-saas-us-scraper into the upload area. Make sure you include:')]),
            bullet('src/main.js'),
            bullet('.actor/actor.json'),
            bullet('.actor/INPUT_SCHEMA.json'),
            bullet('Dockerfile'),
            bullet('package.json'),
            bullet('README.md'),
            numbered('Wait for them to finish uploading.'),
            P([new TextRun({ text: 'Tip: ', font: FONT, size: 22, italics: true, bold: true, color: '595959' }),
                new TextRun({ text: 'if drag-and-drop is finicky, unzip b2b-saas-us-scraper.zip first, then drag the contents (not the outer folder) into the editor.', font: FONT, size: 22, italics: true, color: '595959' })]),

            H('Step 3: Build the Actor', HeadingLevel.HEADING_2),
            numbered([run('Click the '), bold('Build'), run(' button (top right of the editor).')]),
            numbered('Apify will spend 1–3 minutes installing everything and packaging your Actor.'),
            numbered([run('Wait until you see '), bold('“Build succeeded”'), run(' in green. If it fails, scroll the log to find the red error and check the troubleshooting section below.')]),

            H('Step 4: Run it', HeadingLevel.HEADING_2),
            numbered([run('Click the '), bold('Start'), run(' or '), bold('Run'), run(' tab.')]),
            numbered('You’ll see a form built from the input schema. It already has sensible defaults:'),
            bullet([bold('G2 category URLs — '), run('three categories are pre-filled. Change them if you want different ones.')]),
            bullet([bold('Max products — '), run('start with 10 for a test run.')]),
            bullet([bold('US vendors only — '), run('leave checked.')]),
            bullet([bold('Minimum G2 rating — '), run('leave at 0 for your first run.')]),
            bullet([bold('Proxy configuration — '), run('leave on Apify Residential, country US.')]),
            numbered([run('Click '), bold('Start'), run('.')]),
            numbered('The run page opens. You’ll see logs scrolling at the bottom. A test run with maxItems: 10 usually finishes in 2–5 minutes.'),

            H('Step 5: See the results', HeadingLevel.HEADING_2),
            numbered([run('When the run finishes (status turns green and says '), bold('“Succeeded”'), run('), click the '), bold('Storage'), run(' tab on the run page.')]),
            numbered([run('Click '), bold('Dataset'), run('.')]),
            numbered('You’ll see your scraped products as a table. You can:'),
            bullet([bold('View'), run(' them inline.')]),
            bullet([bold('Download'), run(' as JSON, CSV, or Excel using the buttons at the top.')]),
            bullet([run('Copy a '), bold('direct download URL'), run(' for use in other tools (e.g. Zapier, n8n).')]),
            P('That’s it — you launched your Actor.'),

            // ----- Option B -----
            H('Option B — Push from the command line', HeadingLevel.HEADING_1),
            P('Use this if you already have Node.js installed.'),
            numbered([run('Open a terminal and cd into the '), bold('b2b-saas-us-scraper'), run(' folder.')]),
            numbered('Install the Apify CLI once:'),
            code('npm install -g apify-cli'),
            numbered('Log in (opens a browser to authorize):'),
            code('apify login'),
            numbered('Push the Actor:'),
            code('apify push'),
            numbered('The CLI uploads the code and triggers a build on Apify. When it finishes, the terminal prints a link to the Actor in the Console. Open that link and follow Step 4–5 above to run it.'),

            // ----- Cost -----
            H('What it will cost', HeadingLevel.HEADING_1),
            P('Apify charges based on compute time plus proxy traffic. Rough numbers for this Actor:'),
            costTable,
            P('Residential proxies are the main cost driver. The free monthly credit ($5) easily covers test runs and small production runs.'),

            // ----- Scheduling -----
            H('How to schedule it to run automatically', HeadingLevel.HEADING_1),
            P('Once it works manually, you can have Apify run it on a schedule.'),
            numbered('Open your Actor in the Console.'),
            numbered([run('Click the '), bold('Schedules'), run(' tab → '), bold('Create new schedule'), run('.')]),
            numbered('Pick a frequency (e.g. weekly on Mondays at 9am).'),
            numbered([run('Under '), bold('Input'), run(', paste the same input JSON you used in your manual run.')]),
            numbered('Save. Apify will run it automatically and store each run’s dataset.'),

            // ----- Troubleshooting -----
            H('Troubleshooting', HeadingLevel.HEADING_1),

            H('Build fails with a Docker or npm error', HeadingLevel.HEADING_3),
            P([run('Re-check that you uploaded '), bold('package.json'), run(' and '), bold('Dockerfile'), run(' in the root of the Actor (not inside a subfolder). The file tree should show them at the top level.')]),

            H('Run starts but logs say "blocked" or you get 403/429 errors', HeadingLevel.HEADING_3),
            P([run('G2 blocked the request. Make sure '), bold('proxy configuration'), run(' is set to Apify Residential, country US. If you’re already using residential and still getting blocked, lower maxConcurrency (in src/main.js) from 2 to 1 and try again.')]),

            H('Dataset is empty after a successful run', HeadingLevel.HEADING_3),
            P('G2 changed its HTML. Open the run log, find a product URL, open it in your browser, and check which fields are missing. Then update the selectors in the page.evaluate(...) block inside src/main.js. Re-build and re-run.'),

            H('isUSBased is null for everyone', HeadingLevel.HEADING_3),
            P('The "Headquarters" line on G2 isn’t being found. This is the same selector issue — look at a product page on G2 in your browser to see where the HQ is shown now, and adjust the regex in main.js.'),

            H('I want to scrape a different category', HeadingLevel.HEADING_3),
            P([run('Just change the '), bold('categoryUrls'), run(' field in the input form to any G2 category URL. Examples:')]),
            bullet([link('https://www.g2.com/categories/email-marketing', 'https://www.g2.com/categories/email-marketing')]),
            bullet([link('https://www.g2.com/categories/help-desk', 'https://www.g2.com/categories/help-desk')]),
            bullet([link('https://www.g2.com/categories/accounting', 'https://www.g2.com/categories/accounting')]),

            // ----- Help -----
            H('Where to get help', HeadingLevel.HEADING_1),
            bullet([bold('Apify documentation: '), link('docs.apify.com', 'https://docs.apify.com')]),
            bullet([bold('Apify community Discord: '), link('discord.gg/jyEM2PRvMU', 'https://discord.gg/jyEM2PRvMU')]),
            bullet([bold('My Actor’s README: '), run('in your project folder under README.md')]),
            P([new TextRun({ text: 'Good luck — first run is the hardest. After that it’s mostly clicking Start.',
                font: FONT, size: 22, italics: true, color: '595959' })]),
        ],
    }],
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync('HOW-TO-LAUNCH-ON-APIFY.docx', buffer);
    console.log('Wrote HOW-TO-LAUNCH-ON-APIFY.docx');
});
