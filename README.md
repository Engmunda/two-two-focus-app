# Two Two Focus - members' app

Install page for the Two Two Focus Investment Group app. It opens the group's Google Apps Script web app full screen and lets members install it on Android (Chrome: "Install app") and iPhone (Safari: Share > "Add to Home Screen"). No group data is stored here; the ledger stays in Google and every member signs in with their phone number and PIN.

## Rentals app (`/rent/`)

`/rent/` is a separate installable app for the group's 13 rental houses (TT1–TT13). It opens the rentals Google Apps Script web app full screen.

- Tenants open their private link (`…/rent/?t=…`, sent from the admin page) and install it. If the installed app has no link saved (for example on iPhone), it asks the tenant to paste the link once.
- Committee members open `…/rent/?admin` and sign in with the admin PIN.
- `…/rent/?reset` clears the saved choice on that phone.

No rent data is stored here; it stays in the Google Sheet.
