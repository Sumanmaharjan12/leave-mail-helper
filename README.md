# Leave Mail Helper

A 100% free, browser-based application built to help professionals quickly compose, customize, and send leave application emails without relying on external AI APIs or cloud services.

## Features
- **Zero AI / Full Privacy**: Runs entirely in your browser using local storage.
- **Quick Reasons**: Categorized chips for health, family, personal, emergency, work, and festivals.
- **Smart Calculations**: Auto-calculates leave duration excluding weekends and local holidays (Nepal, India, etc.).
- **Custom Templates & Handover**: Pre-written templates with variable replacement and optional handover notes.
- **Export & Share**: Direct export via mailto, copy to clipboard, WhatsApp share, or downloadable .ics calendar events.
- **Leave Tracker**: Log past and upcoming leaves with quotas and visual charts.

## Local Testing
1. Clone the repository.
2. Open `index.html` directly in your browser or serve using a local static server (e.g., `npx serve`).

## GitHub Pages Deployment
This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy.yml`.

### Step-by-Step Click Guide:
1. **Settings > Pages**: Set **Source** to `GitHub Actions`.
2. **Settings > Environments**: Review `github-pages` (ensure no blocking rules or branch restrictions prevent deployment).
3. **Settings > Actions > General**: Set **Workflow permissions** to `Read and write`.
4. To cancel a stuck run: Go to the **Actions** tab, select the running workflow, and click **Cancel workflow**, then re-run.
5. Find your live URL under the **Pages** section in your repository settings once deployment succeeds.

### Troubleshooting:
- **Stuck deployment ("Getting Pages deployment status...")**: Ensure `id-token: write` and `pages: write` permissions are set in `.github/workflows/deploy.yml`.
- **Blank page or 404 on refresh**: Verify that asset paths are relative or correctly set under your repository base path.