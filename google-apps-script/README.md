# Demo request form → Google Sheet

The website's "Request a demo" form sends each entry to a Google Apps Script web app,
which adds a row to a private Google Sheet in your Google account. No server or paid hosting needed.

## One-time setup (about 5 minutes)

1. Go to <https://sheets.new> (signed in to your Google account) and name the sheet
   **NexGenOrg website – demo requests**.
2. In the sheet: **Extensions → Apps Script**.
3. Delete the starter code, paste in everything from [`Code.gs`](Code.gs), and press **Save**.
   - Optional: set `NOTIFY_EMAIL` to your address to get an email for each request.
4. **Deploy → New deployment** → gear icon → **Web app**:
   - Description: `website form`
   - Execute as: **Me**
   - Who has access: **Anyone** (needed so website visitors can submit; they can't see the sheet)
5. Click **Deploy**, approve the permissions Google asks for (it's your own script), and copy the
   **Web app URL** (ends in `/exec`).
6. Paste that URL into [`../config.js`](../config.js) as `formEndpoint`, commit and push.

Check it's live by opening the `/exec` URL in a browser: it should show
`{"ok":true,"service":"nexgenorg-demo-requests"}`. Then send a test entry from the site;
a **Requests** tab appears in the sheet with the row.

## After changing Code.gs

Paste the new code, then **Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy**.
Editing an existing deployment keeps the same URL, so `config.js` doesn't change.

## Notes

- The web app URL isn't a secret (it's visible in the site's source), but it only accepts form entries.
  Spam is filtered by a hidden "honeypot" field; add reCAPTCHA later if spam becomes a problem.
- Entries are trimmed, length-capped and protected against spreadsheet formula injection.
