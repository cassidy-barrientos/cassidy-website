# Edit your website in a browser

You do not need GitHub Desktop, a local Git checkout, or iCloud syncing to change the wording.

1. Open this repository on github.com.
2. Open **website-copy.md**.
3. Click the pencil icon (Edit this file).
4. Change the wording below the `##` labels. Leave those labels intact: they connect the text to its place in the layout.
5. Click **Commit changes**, enter a short description such as “Update research introduction,” and commit to **main**.
6. Open the **Actions** tab. Once “Deploy website to GitHub Pages” shows a green check, refresh your website.

`*words*` adds italic emphasis. `**words**` adds bold. A new line creates a line break. Use `[name](https://example.com)` to add a link. Images and the overall layout are maintained separately in the HTML templates.

For an unpublished revision, choose “Create a new branch” when committing instead. You can ask Cassidy's Codex chat to preview and publish that branch when ready.

## Where to find the wording

- Website / Top: opening name, role, and tagline.
- Website / About: biography.
- Website / Approach: research values and fieldwork text.
- Website / Research: research introduction and the four projects, in page order.
- Website / Publications: publication-section heading and citation text.
- Website / Blog: coming-soon message.
- Website / Cv: selected background on the homepage.
- Website / Contact: contact heading, email, and affiliation.
- CV / Background: the separate selected CV page.

Editing the email here also updates the copy-email button automatically. Titles and URLs used by search engines are in `templates/index.html`.

## Local copies

If you ever want to work locally, keep the Git checkout outside Desktop, Documents, and iCloud Drive. This copy of the site in Documents contains ordinary files, not an active Git repository. The previous Git metadata was moved out of Documents.
