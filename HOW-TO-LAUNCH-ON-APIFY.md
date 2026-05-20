# How to launch the B2B SaaS US Scraper on Apify

A simple, step-by-step guide. No coding experience required after this point — you already have the code.

---

## Before you start

You need three things:

1. **The folder I just built** — `b2b-saas-us-scraper` (or the `.zip` of it).
2. **A free Apify account** — sign up at https://apify.com. The free plan gives you $5 of usage credit each month, which is enough to test the Actor.
3. **About 15 minutes** the first time.

There are two ways to get your code onto Apify. Pick whichever feels easier:

- **Option A — Web upload** (no terminal, easiest for first-timers).
- **Option B — Command line** (faster once you've done it once).

---

## Option A — Upload through the website

### Step 1: Create a new Actor

1. Log in to https://console.apify.com.
2. In the left menu click **Actors** → **Development**.
3. Click the **Create new** button (top right).
4. Choose the template called **"Empty"** (or "Start from scratch"). Don't pick one of the pre-built templates — you already have your own code.
5. Give it a name like `b2b-saas-us-scraper` and click **Create**.

### Step 2: Replace the starter code with yours

Apify opens a web-based code editor. You'll see a few placeholder files. You need to replace them with the files from the folder I built.

1. In the file tree on the left, delete the placeholder files (right-click → Delete).
2. Click the **Upload files** button (it looks like an upload arrow at the top of the file tree).
3. Drag and drop **all the files and folders** from `b2b-saas-us-scraper` into the upload area. Make sure you include:
   - `src/main.js`
   - `.actor/actor.json`
   - `.actor/INPUT_SCHEMA.json`
   - `Dockerfile`
   - `package.json`
   - `README.md`
4. Wait for them to finish uploading.

> Tip: if drag-and-drop is finicky, unzip `b2b-saas-us-scraper.zip` first, then drag the contents (not the outer folder) into the editor.

### Step 3: Build the Actor

1. Click the **Build** button (top right of the editor).
2. Apify will spend 1–3 minutes installing everything and packaging your Actor.
3. Wait until you see **"Build succeeded"** in green. If it fails, scroll the log to find the red error and check the troubleshooting section below.

### Step 4: Run it

1. Click the **Start** or **Run** tab.
2. You'll see a form built from the input schema. It already has sensible defaults:
   - **G2 category URLs** — three categories are pre-filled. Change them if you want different ones.
   - **Max products** — start with `10` for a test run.
   - **US vendors only** — leave checked.
   - **Minimum G2 rating** — leave at 0 for your first run.
   - **Proxy configuration** — leave on Apify Residential, country US.
3. Click **Start**.
4. The run page opens. You'll see logs scrolling at the bottom. A test run with `maxItems: 10` usually finishes in 2–5 minutes.

### Step 5: See the results

1. When the run finishes (status turns green and says **"Succeeded"**), click the **Storage** tab on the run page.
2. Click **Dataset**.
3. You'll see your scraped products as a table. You can:
   - **View** them inline.
   - **Download** as JSON, CSV, or Excel using the buttons at the top.
   - Copy a **direct download URL** for use in other tools (e.g. Zapier, n8n).

That's it — you launched your Actor.

---

## Option B — Push from the command line

Use this if you already have Node.js installed.

1. Open a terminal and `cd` into the `b2b-saas-us-scraper` folder.
2. Install the Apify CLI once: `npm install -g apify-cli`
3. Log in: `apify login` (it opens a browser to authorize).
4. Push the Actor: `apify push`
5. The CLI uploads the code and triggers a build on Apify. When it finishes, the terminal prints a link to the Actor in the Console. Open that link and follow Step 4–5 above to run it.

---

## What it will cost

Apify charges based on **compute time** plus **proxy traffic**. Rough numbers for this Actor:

- **Small test run (10 products):** ~$0.05–0.15.
- **Medium run (100 products):** ~$0.50–1.50.
- **Large run (1000 products):** ~$5–15.

Residential proxies are the main cost driver. The free monthly credit ($5) easily covers test runs and small production runs.

---

## How to schedule it to run automatically

Once it works manually, you can have Apify run it on a schedule.

1. Open your Actor in the Console.
2. Click the **Schedules** tab → **Create new schedule**.
3. Pick a frequency (e.g. weekly on Mondays at 9am).
4. Under **Input**, paste the same input JSON you used in your manual run.
5. Save. Apify will run it automatically and store each run's dataset.

---

## Troubleshooting

**Build fails with a Docker or npm error.**
Re-check that you uploaded `package.json` and `Dockerfile` in the **root** of the Actor (not inside a subfolder). The file tree should show them at the top level.

**Run starts but logs say "blocked" or you get 403/429 errors.**
G2 blocked the request. Make sure **proxy configuration** is set to Apify Residential, country US. If you're already using residential and still getting blocked, lower `maxConcurrency` (in `src/main.js`) from 2 to 1 and try again.

**Dataset is empty after a successful run.**
G2 changed its HTML. Open the run log, find a product URL, open it in your browser, and check which fields are missing. Then update the selectors in the `page.evaluate(...)` block inside `src/main.js`. Re-build and re-run.

**It runs but `isUSBased` is `null` for everyone.**
The "Headquarters" line on G2 isn't being found. This is the same selector issue — look at a product page on G2 in your browser to see where the HQ is shown now, and adjust the regex in `main.js`.

**I want to scrape a different category.**
Just change the `categoryUrls` field in the input form to any G2 category URL. Examples:
- `https://www.g2.com/categories/email-marketing`
- `https://www.g2.com/categories/help-desk`
- `https://www.g2.com/categories/accounting`

---

## Where to get help

- **Apify documentation:** https://docs.apify.com
- **Apify community Discord:** https://discord.gg/jyEM2PRvMU
- **My Actor's README:** in your project folder under `README.md`

Good luck — first run is the hardest. After that it's mostly clicking **Start**.
